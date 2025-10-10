import React, { useState, useEffect } from 'react'
import styles from '../Salarycomparison/Common/PaymentModal.module.scss'
import { CommonContext } from '../Components/Common/GlobalContext'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import Image from 'next/image'
import Visa from '../../public/images/SalaryComparison/visa.png'
import paymentSuccess from '../../public/images/SalaryComparison/payment.png'
import Loader from '../../public/images/SalaryComparison/loader.gif'
import ErrorIcon from '../../public/images/SalaryComparison/Danger_Circle.svg'

interface PaymentModalProps {
  isOpen: boolean
  closeModal: () => void
  onConfirm: (values: any) => void
  paymentStatus: 'idle' | 'processing' | 'success' | 'error'
  setPaymentStatus: (status: 'idle' | 'processing' | 'success' | 'error') => void
}

interface PaymentFormValues {
  cardName: string
  cardNumber: string
  expiry: string
  cvc: string
  saveCard: boolean
}

const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  closeModal,
  onConfirm,
  paymentStatus,
  setPaymentStatus,
}) => {
  const { userLoggedIn } = React.useContext(CommonContext)
  const [selectedMethod, setSelectedMethod] = useState<'saved' | 'card'>(
    userLoggedIn ? 'saved' : 'card',
  )
  const [showSuccess, setShowSuccess] = useState(false)
  const [showError, setShowError] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [savedCards, setSavedCards] = useState<any[]>([])
  const [formValid, setFormValid] = useState(false)

  // Load saved cards from localStorage on component mount
  useEffect(() => {
    if (userLoggedIn) {
      const saved = localStorage.getItem('savedPaymentMethods')
      if (saved) {
        try {
          const parsedCards = JSON.parse(saved)
          setSavedCards(parsedCards)
          
          // If there are saved cards, set the first one as selected by default
          if (parsedCards.length > 0) {
            setSelectedMethod('saved')
          }
        } catch (error) {
          console.error('Error loading saved payment methods:', error)
        }
      }
    }
  }, [userLoggedIn])

  // Handle payment status changes with transitions
  useEffect(() => {
    if (paymentStatus === 'success') {
      setShowSuccess(true)
      setShowError(false)
    } else if (paymentStatus === 'error') {
      setShowError(true)
      setShowSuccess(false)
    } else {
      setShowSuccess(false)
      setShowError(false)
    }
  }, [paymentStatus])

  // Reset states when modal closes
  useEffect(() => {
    if (!isOpen) {
      setShowSuccess(false)
      setShowError(false)
      setErrorMessage('')
      setFormValid(false)
    }
  }, [isOpen])

  // Yup validation schema
  const PaymentSchema = Yup.object().shape({
    cardName:
      selectedMethod === 'card'
        ? Yup.string().required('Name on card is required')
        : Yup.string(),
    cardNumber:
      selectedMethod === 'card'
        ? Yup.string()
            .matches(/^[0-9]{16}$/, 'Card number must be 16 digits')
            .required('Card number is required')
        : Yup.string(),
    expiry:
      selectedMethod === 'card'
        ? Yup.string()
            .matches(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Use MM/YY format')
            .required('Expiry is required')
        : Yup.string(),
    cvc:
      selectedMethod === 'card'
        ? Yup.string()
            .matches(/^[0-9]{3,4}$/, 'CVC must be 3 or 4 digits')
            .required('CVC is required')
        : Yup.string(),
    saveCard: Yup.boolean(),
  })

  const initialValues: PaymentFormValues = {
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvc: '',
    saveCard: false,
  }

  const handleFormSubmit = (values: PaymentFormValues) => {
    console.log('Form submitted with values:', values)
    
    // If user wants to save card and is logged in, save the payment method
    if (values.saveCard && userLoggedIn && selectedMethod === 'card') {
      savePaymentMethod(values)
    }
    
    onConfirm(values)
  }

  const savePaymentMethod = (cardData: PaymentFormValues) => {
    try {
      const cardToSave = {
        id: Date.now().toString(),
        type: 'visa', // You can detect card type based on card number
        lastFour: cardData.cardNumber.slice(-4),
        expiry: cardData.expiry,
        name: cardData.cardName,
        savedAt: new Date().toISOString()
      }

      const updatedCards = [...savedCards, cardToSave]
      setSavedCards(updatedCards)
      
      // Save to localStorage
      localStorage.setItem('savedPaymentMethods', JSON.stringify(updatedCards))
      
      console.log('Payment method saved successfully')
    } catch (error) {
      console.error('Error saving payment method:', error)
    }
  }

  const getCardIcon = (cardType: string) => {
    // You can add more card types here
    switch (cardType.toLowerCase()) {
      case 'visa':
        return Visa
      default:
        return Visa
    }
  }

  const formatExpiry = (expiry: string) => {
    if (!expiry) return ''
    return expiry.replace('-', '/')
  }

  const handleRetryPayment = () => {
    // Reset all states to show the payment form again
    setShowError(false)
    setErrorMessage('')
    setPaymentStatus('idle') // This will now work
  }

  const handleSavedCardSelect = () => {
    setSelectedMethod('saved')
    setFormValid(true) // Saved method is always valid
  }

  const handleNewCardSelect = () => {
    setSelectedMethod('card')
    setFormValid(false) // Reset validation for new card
  }

  // Function to validate form and update formValid state
  const validateForm = (values: PaymentFormValues, errors: any) => {
    if (selectedMethod === 'saved') {
      setFormValid(true)
      return
    }

    // For card method, check if all required fields are filled and valid
    const hasErrors = Object.keys(errors).length > 0
    const allFieldsFilled = values.cardName && values.cardNumber && values.expiry && values.cvc
    
    setFormValid(!hasErrors && !!allFieldsFilled)
  }

  if (!isOpen) return null

  return (
    <div className={styles.overlay}>
      <div className={styles.drawer}>
        {/* Header */}
        <div className={`${styles.header} border-bottom p-3`}>
          <h2>Payment Details</h2>
          <button
            onClick={closeModal}
            className={styles.closeBtn}
            disabled={paymentStatus === 'processing'}
          >
            ✕
          </button>
        </div>

        <div className={styles.contentWrapper}>
          {/* Processing State */}
          {paymentStatus === 'processing' && (
            <div className={`${styles.processingContainer} ${styles.fadeIn}`}>
              <div className={styles.processingState}>
                <div className={styles.loaderContainer}>
                  <Image
                    src={Loader}
                    alt="Processing payment"
                    width={80}
                    height={80}
                    className={styles.loaderGif}
                  />
                </div>
                <div>
                  <h3 className={styles.processingTitle}>
                    Payment in progress
                  </h3>
                  <p className={styles.processingMessage}>
                    Please wait while we process your payment.
                    <br />
                    Do not close this window.
                  </p>
                  <div className={styles.loadingDots}>
                    <span className={styles.loadingText}>Processing</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Success State */}
          {paymentStatus === 'success' && showSuccess && (
            <div className={`${styles.successContainer} ${styles.slideIn}`}>
              <div className={styles.successContent}>
                <div className={styles.successIconWrapper}>
                  <Image
                    src={paymentSuccess}
                    alt="Payment Successful"
                    width={80}
                    height={80}
                    className={styles.successIcon}
                  />
                </div>
                <div className={styles.successText}>
                  <h3 className={styles.successTitle}>Payment Successful!</h3>
                  <p className={styles.successMessage}>
                    Your payment has been processed successfully.
                    <br />
                    {userLoggedIn && selectedMethod === 'card' && initialValues.saveCard && 
                      'Your card details have been saved for future payments.'
                    }
                    <br />
                    Redirecting to dashboard...
                  </p>
                </div>
                <div className={styles.progressBar}>
                  <div className={styles.progressFill}></div>
                </div>
              </div>
            </div>
          )}

          {/* Error State */}
          {paymentStatus === 'error' && showError && (
            <div className={`${styles.errorContainer} ${styles.slideIn}`}>
              <div className={styles.errorContent}>
                <div className={styles.errorIconWrapper}>
                  <Image
                    src={ErrorIcon}
                    alt="Payment Failed"
                    width={80}
                    height={80}
                    className={styles.errorIcon}
                  />
                </div>
                <div className={styles.errorText}>
                  <h3 className={styles.errorTitle}>Payment Failed</h3>
                  <p className={styles.errorMessage}>
                    {errorMessage || 'There was an issue processing your payment. Please try again.'}
                  </p>
                </div>
                <div className={styles.errorActions}>
                  <button
                    onClick={handleRetryPayment}
                    className={styles.retryButton}
                  >
                    Try Again
                  </button>
                  <button
                    onClick={closeModal}
                    className={styles.cancelButton}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Payment Form (Idle State) */}
          {paymentStatus === 'idle' && !showError && (
            <div className={`${styles.body} ${styles.fadeIn}`}>
              <Formik
                initialValues={initialValues}
                validationSchema={PaymentSchema}
                onSubmit={handleFormSubmit}
                validateOnChange={true}
                validateOnBlur={true}
              >
                {({
                  handleSubmit,
                  errors,
                  touched,
                  values,
                  setFieldValue,
                }) => {
                  // Update form validation status when values or errors change
                  useEffect(() => {
                    validateForm(values, errors)
                  }, [values, errors])

                  return (
                    <Form onSubmit={handleSubmit} id="payment-form">
                      {/* Saved Payment Methods - Only show for logged-in users with saved cards */}
                      {userLoggedIn && savedCards.length > 0 && (
                        <>
                          <div className={styles.section}>
                            <h4>Saved details</h4>
                            {savedCards.map((card) => (
                              <label
                                key={card.id}
                                className={`${styles.option} comparisonHeading w-100`}
                              >
                                <input
                                  type="radio"
                                  name="paymentMethod"
                                  checked={selectedMethod === 'saved'}
                                  onChange={handleSavedCardSelect}
                                />
                                <span>
                                  <Image
                                    height={25}
                                    width={55}
                                    src={getCardIcon(card.type)}
                                    alt={card.type}
                                  />
                                  &nbsp; {card.type.charAt(0).toUpperCase() + card.type.slice(1)} **** {card.lastFour}
                                  <span className={styles.expiry}>
                                    &nbsp; Expires {formatExpiry(card.expiry)}
                                  </span>
                                </span>
                              </label>
                            ))}
                          </div>
                          <hr />
                        </>
                      )}

                      {/* Credit/Debit option */}
                      <div className={styles.section}>
                        <h4>Payment methods</h4>
                        <label
                          className={`${styles.option} comparisonHeading w-100`}
                        >
                          <input
                            type="radio"
                            name="paymentMethod"
                            checked={selectedMethod === 'card'}
                            onChange={handleNewCardSelect}
                          />
                          <span>Credit/Debit Card</span>
                        </label>
                      </div>

                      {/* Card details form */}
                      {selectedMethod === 'card' && (
                        <div
                          className={`${styles.cardForm} mt-3 myaccount_form `}
                        >
                          <div className="form-floating mb-3">
                            <Field
                              type="text"
                              name="cardName"
                              id="cardName"
                              className={`form-control act-border-gray fs-20 ${
                                errors.cardName && touched.cardName
                                  ? 'is-invalid'
                                  : ''
                              }`}
                              placeholder=" "
                            />
                            <label htmlFor="cardName">Name on card*</label>
                            <ErrorMessage
                              name="cardName"
                              component="div"
                              className="text-danger small mt-1"
                            />
                          </div>

                          <div className="form-floating mb-3">
                            <Field
                              type="text"
                              name="cardNumber"
                              id="cardNumber"
                              className={`form-control act-border-gray fs-20 ${
                                errors.cardNumber && touched.cardNumber
                                  ? 'is-invalid'
                                  : ''
                              }`}
                              placeholder=" "
                              maxLength={16}
                            />
                            <label htmlFor="cardNumber">Card Number</label>
                            <ErrorMessage
                              name="cardNumber"
                              component="div"
                              className="text-danger small mt-1"
                            />
                          </div>

                          <div className="d-flex gap-3">
                            <div className="form-floating mb-3 flex-fill">
                              <Field
                                type="text"
                                name="expiry"
                                id="expiry"
                                className={`form-control act-border-gray fs-20 ${
                                  errors.expiry && touched.expiry
                                    ? 'is-invalid'
                                    : ''
                                }`}
                                placeholder=" "
                                maxLength={5}
                              />
                              <label htmlFor="expiry">Expiry Date (MM/YY)</label>
                              <ErrorMessage
                                name="expiry"
                                component="div"
                                className="text-danger small mt-1"
                              />
                            </div>

                            <div className="form-floating mb-3 flex-fill">
                              <Field
                                type="text"
                                name="cvc"
                                id="cvc"
                                className={`form-control act-border-gray fs-20 ${
                                  errors.cvc && touched.cvc ? 'is-invalid' : ''
                                }`}
                                placeholder=" "
                                maxLength={4}
                              />
                              <label htmlFor="cvc">CVC</label>
                              <ErrorMessage
                                name="cvc"
                                component="div"
                                className="text-danger small mt-1"
                              />
                            </div>
                          </div>

                          {/* Save Card Option - Only show for logged-in users */}
                          {userLoggedIn && (
                            <div className="form-check mt-2">
                              <Field
                                type="checkbox"
                                name="saveCard"
                                id="saveCard"
                                className="form-check-input"
                              />
                              <label
                                className="form-check-label"
                                htmlFor="saveCard"
                              >
                                Save card details for future payments
                              </label>
                            </div>
                          )}
                        </div>
                      )}
                    </Form>
                  )
                }}
              </Formik>
            </div>
          )}
        </div>

        {/* Footer with Pay Button (only show in idle state) */}
        {paymentStatus === 'idle' && !showError && (
          <div className={styles.footer}>
            <button
              type="button"
              className={styles.payBtn}
              onClick={() => {
                console.log('Make Payment button clicked')

                if (selectedMethod === 'saved' && savedCards.length > 0) {
                  // Use the first saved card (you can enhance this to let users select which saved card to use)
                  const savedCard = savedCards[0]
                  onConfirm({ 
                    method: 'saved',
                    savedCardId: savedCard.id 
                  })
                } else {
                  const form = document.getElementById(
                    'payment-form',
                  ) as HTMLFormElement
                  if (form) {
                    form.dispatchEvent(
                      new Event('submit', { cancelable: true, bubbles: true }),
                    )
                  }
                }
              }}
              disabled={!formValid}
            >
              Make Payment →
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default PaymentModal