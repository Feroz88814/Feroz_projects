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
import { getCardDetails } from '../pages/api/salaryComparison'


interface PaymentModalProps {
  isOpen: boolean
  closeModal: () => void
  // eslint-disable-next-line no-unused-vars
  onConfirm: (values: any) => void
  paymentStatus: 'idle' | 'processing' | 'success' | 'error'
  // eslint-disable-next-line no-unused-vars
  setPaymentStatus: (status: 'idle' | 'processing' | 'success' | 'error') => void
    userType?: string 
}

interface PaymentFormValues {
  cardName: string
  cardNumber: string
  expiry: string
  cvc: string
  saveCard: boolean
}

interface SavedCard {
  id: string
  type: string
  lastFour: string
  expiry: string
  name: string
  savedAt: string
}

const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  closeModal,
  onConfirm,
  paymentStatus,
  setPaymentStatus,
  userType,
}) => {
  const { userLoggedIn } = React.useContext(CommonContext)
  const [selectedMethod, setSelectedMethod] = useState<'saved' | 'card'>(
    userLoggedIn ? 'saved' : 'card',
  )
  const [showSuccess, setShowSuccess] = useState(false)
  const [showError, setShowError] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [savedCards, setSavedCards] = useState<SavedCard[]>([])
  const [formValid, setFormValid] = useState(false)
  const [retryAttempt, setRetryAttempt] = useState(0)
  const [loadingCards, setLoadingCards] = useState(false)

  // Load saved cards from API for logged-in users
  useEffect(() => {
    const fetchSavedCards = async () => {
      if (userLoggedIn && isOpen) {
        setLoadingCards(true)
        try {

          const response = await getCardDetails(userType)
          console.log('API response for saved cards:', response)
          
          if (response?.data?.cards && Array.isArray(response.data.cards)) {
            const formattedCards: SavedCard[] = response.data.cards.map((card: any) => ({
              id: card.id || card.card_id || Date.now().toString(),
              type: card.card_type?.toLowerCase() || 'visa',
              lastFour: card.last_four_digits || card.lastFour || '0000',
              expiry: card.expiry_date || card.expiry || '',
              name: card.card_holder_name || card.name || '',
              savedAt: card.created_at || card.savedAt || new Date().toISOString()
            }))
            setSavedCards(formattedCards)
            

            if (formattedCards.length > 0) {
              setSelectedMethod('saved')
              setFormValid(true)
            } else {
              setSelectedMethod('card')
              setFormValid(false)
            }
          } else {
            console.log('No saved cards found in API response')
            setSavedCards([])
            setSelectedMethod('card')
            setFormValid(false)
          }
        } catch (error) {
          console.error('Error fetching saved cards from API:', error)
          setSavedCards([])
          setSelectedMethod('card')
          setFormValid(false)
        } finally {
          setLoadingCards(false)
        }
      }
    }

    if (isOpen && userLoggedIn) {
      fetchSavedCards()
    }
  }, [isOpen, userLoggedIn, userType])

  useEffect(() => {
    console.log('Payment status changed:', paymentStatus)
    
    if (paymentStatus === 'success') {
      setShowSuccess(true)
      setShowError(false)
      setErrorMessage('')
    } else if (paymentStatus === 'error') {
      setShowError(true)
      setShowSuccess(false)
      setErrorMessage(prev => prev || 'There was an issue processing your payment. Please try again.')
    } else {
      setShowSuccess(false)
      setShowError(false)
      setErrorMessage('')
    }
  }, [paymentStatus])

  // Reset states when modal closes
  useEffect(() => {
    if (!isOpen) {
      setShowSuccess(false)
      setShowError(false)
      setErrorMessage('')
      setFormValid(false)
      setRetryAttempt(0)
      // Reset payment status when modal closes completely
      if (paymentStatus !== 'success') {
        setPaymentStatus('idle')
      }
    }
  }, [isOpen, paymentStatus, setPaymentStatus])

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
    console.log('Save card checked:', values.saveCard)
    console.log('Retry attempt:', retryAttempt)
    
    // Prepare payment data with save_payment_details
    const paymentData = {
      ...values,
      save_payment_details: values.saveCard // This will be true/false based on checkbox
    }
    
    console.log('Payment data being sent:', paymentData)
    
    onConfirm(paymentData)
  }

  const getCardIcon = (cardType: string) => {
    switch (cardType.toLowerCase()) {
      case 'visa':
        return Visa
      case 'mastercard':
        // Add mastercard icon import if available
        return Visa
      case 'amex':
        // Add amex icon import if available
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
    console.log('Retry payment clicked, resetting to idle state')
    setShowError(false)
    setErrorMessage('')
    setRetryAttempt(prev => prev + 1)
    setPaymentStatus('idle')

    setTimeout(() => {
      setFormValid(selectedMethod === 'saved')
    }, 100)
  }

  const handleSavedCardSelect = (cardId?: string) => {
    console.log(cardId)
    setSelectedMethod('saved')
    setFormValid(true)
  }

  const handleNewCardSelect = () => {
    setSelectedMethod('card')
    setFormValid(false)
  }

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

  // Enhanced close modal handler
  const handleCloseModal = () => {
    if (paymentStatus !== 'processing') {
      // Reset states before closing
      setShowError(false)
      setErrorMessage('')
      setRetryAttempt(0)
      setPaymentStatus('idle')
      closeModal()
    }
  }

  if (!isOpen) return null

  return (
    <div className={styles.overlay}>
      <div className={styles.drawer}>
        {/* Header */}
        <div className={`${styles.header} border-bottom p-3`}>
          <h2>Payment Details</h2>
          <button
            onClick={handleCloseModal}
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
                  <h3 className={styles.errorTitle}>
                    Payment Failed {retryAttempt > 0 ? `(Attempt ${retryAttempt + 1})` : ''}
                  </h3>
                  <p className={styles.errorMessage}>
                    {errorMessage || 'There was an issue processing your payment. Please try again.'}
                  </p>
                  {retryAttempt > 0 && (
                    <p className={styles.retryNote}>
                      Previous attempts: {retryAttempt}
                    </p>
                  )}
                </div>
                <div className={styles.errorActions}>
                  <button
                    onClick={handleRetryPayment}
                    className={styles.retryButton}
                  >
                    Try Again
                  </button>
                  <button
                    onClick={handleCloseModal}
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
                key={retryAttempt}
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
                  resetForm,
                }) => {
                  // Reset form when retry is attempted
                  // eslint-disable-next-line react-hooks/rules-of-hooks
                  useEffect(() => {
                    if (retryAttempt > 0) {
                      resetForm()
                    }
                  }, [resetForm])

                  // eslint-disable-next-line react-hooks/rules-of-hooks
                  useEffect(() => {
                    validateForm(values, errors)
                  }, [values, errors])

                  return (
                    <Form onSubmit={handleSubmit} id="payment-form">
                      {/* Saved Payment Methods - Only show for logged-in users with saved cards */}
                      {userLoggedIn && (
                        <>
                          <div className={styles.section}>
                            <h4>Saved details</h4>
                            {loadingCards ? (
                              <div className={styles.loadingCards}>
                                <p>Loading saved cards...</p>
                              </div>
                            ) : savedCards.length > 0 ? (
                              savedCards.map((card) => (
                                <label
                                  key={card.id}
                                  className={`${styles.option} comparisonHeading w-100`}
                                >
                                  <input
                                    type="radio"
                                    name="paymentMethod"
                                    checked={selectedMethod === 'saved'}
                                    onChange={() => handleSavedCardSelect(card.id)}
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
                              ))
                            ) : (
                              <p className={styles.noCardsMessage}>
                                No saved cards found
                              </p>
                            )}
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
                console.log('Make Payment button clicked, retry attempt:', retryAttempt)

                if (selectedMethod === 'saved' && savedCards.length > 0) {
                  // Use the first saved card
                  const savedCard = savedCards[0]
                  onConfirm({ 
                    method: 'saved',
                    savedCardId: savedCard.id,
                    save_payment_details: false // For saved cards, we don't need to save again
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
              disabled={!formValid || (userLoggedIn && selectedMethod === 'saved' && savedCards.length === 0)}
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