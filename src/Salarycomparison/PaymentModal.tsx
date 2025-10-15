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
import { createPaymentToken, luhnCheck } from './Services/paymentProcessor'

interface PaymentModalProps {
  isOpen: boolean
  closeModal: () => void
  // eslint-disable-next-line no-unused-vars
  onConfirm: (values: any) => void
  paymentStatus: 'idle' | 'processing' | 'success' | 'error'
  // eslint-disable-next-line no-unused-vars
  setPaymentStatus: (
    // eslint-disable-next-line no-unused-vars
    status: 'idle' | 'processing' | 'success' | 'error',
  ) => void
  userType?: string
}

interface PaymentFormValues {
  cardName: string
  cardNumber: string
  expiry: string
  cvc: string
  saveCard: boolean
  selectedCardId?: string
}

interface SavedCard {
  id: string
  type: string
  lastFour: string
  expiry: string
  name: string
  savedAt: string
  card_number?: string
}

// Custom Expiry Field Component with auto-formatting
const ExpiryField = ({ field, form, ...props }: any) => {
  const formatExpiryInput = (value: string): string => {
    const numbers = value.replace(/\D/g, '')
    if (numbers.length >= 2) {
      return `${numbers.slice(0, 2)}/${numbers.slice(2, 4)}`
    }
    return numbers
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formattedValue = formatExpiryInput(e.target.value)
    form.setFieldValue(field.name, formattedValue)
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!/[0-9]/.test(e.key) && e.key !== 'Backspace') {
      e.preventDefault()
    }
  }

  return (
    <input
      {...field}
      {...props}
      type="text"
      maxLength={5}
      onChange={handleChange}
      onKeyPress={handleKeyPress}
      placeholder="MM/YY"
      className={`form-control act-border-gray fs-20 ${
        form.errors[field.name] && form.touched[field.name] ? 'is-invalid' : ''
      }`}
    />
  )
}

// Custom Card Number Field Component with auto-formatting
const CardNumberField = ({ field, form, ...props }: any) => {
  const formatCardNumber = (value: string): string => {
    const numbers = value.replace(/\D/g, '')
    return numbers.replace(/(\d{4})/g, '$1 ').trim()
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\D/g, '')
    const formattedValue = formatCardNumber(rawValue)

    // Store only the raw numbers in formik (without spaces)
    form.setFieldValue(field.name, rawValue)

    // Update display value (with spaces for readability)
    e.target.value = formattedValue
  }

  const displayValue = formatCardNumber(field.value)

  return (
    <input
      {...field}
      {...props}
      value={displayValue}
      type="text"
      inputMode="numeric"
      autoComplete="cc-number"
      maxLength={19}
      onChange={handleChange}
      onKeyPress={(e: React.KeyboardEvent<HTMLInputElement>) => {
        if (!/[0-9]/.test(e.key) && e.key !== 'Backspace') {
          e.preventDefault()
        }
      }}
      className={`form-control act-border-gray fs-20 ${
        form.errors[field.name] && form.touched[field.name] ? 'is-invalid' : ''
      }`}
    />
  )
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
  const [selectedCardId, setSelectedCardId] = useState<string>('')
  const [showSuccess, setShowSuccess] = useState(false)
  const [showError, setShowError] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [savedCards, setSavedCards] = useState<SavedCard[]>([])
  const [formValid, setFormValid] = useState(false)
  const [retryAttempt, setRetryAttempt] = useState(0)
  const [loadingCards, setLoadingCards] = useState(false)

  // Enhanced validation schema with Luhn check
  const PaymentSchema = Yup.object().shape({
    cardName: Yup.string()
      .matches(/^[a-zA-Z\s]+$/, 'Name should contain only letters and spaces')
      .min(2, 'Name too short')
      .max(50, 'Name too long')
      .required('Name on card is required'),

    cardNumber: Yup.string()
      .matches(/^[0-9]{16}$/, 'Card number must be 16 digits')
      .test('luhn-check', 'Invalid card number', (value) => {
        if (!value) return false
        return luhnCheck(value)
      })
      .required('Card number is required'),

    expiry: Yup.string()
      .matches(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Use MM/YY format')
      .test('is-valid-expiry', 'Card has expired', function (value) {
        if (!value) return false
        const [month, year] = value.split('/')
        const expiryDate = new Date(2000 + parseInt(year), parseInt(month) - 1)
        const currentDate = new Date()
        return expiryDate > currentDate
      })
      .required('Expiry is required'),

    cvc: Yup.string()
      .matches(/^[0-9]{3,4}$/, 'CVC must be 3 or 4 digits')
      .required('CVC is required'),

    saveCard: Yup.boolean(),
  })

  // Load saved cards from API for logged-in users
  useEffect(() => {
    const fetchSavedCards = async () => {
      if (userLoggedIn && isOpen) {
        setLoadingCards(true)
        try {
          const response = await getCardDetails(userType)
          console.log('API response for saved cards:', response)

          if (response?.data && Array.isArray(response.data)) {
            const formattedCards: SavedCard[] = response.data.map(
              (card: any) => ({
                id: card._id || card.id || Date.now().toString(),
                type: card.card_type?.toLowerCase() || 'visa',
                lastFour:
                  card.card_number?.replace(/\*/g, '').slice(-4) ||
                  card.last_four_digits ||
                  card.lastFour ||
                  '0000',
                expiry: card.expiration_date || card.expiry || '',
                name: card.name_on_card || card.name || '',
                savedAt:
                  card.createdAt || card.savedAt || new Date().toISOString(),
                card_number: card.card_number,
              }),
            )
            setSavedCards(formattedCards)

            if (formattedCards.length > 0) {
              setSelectedMethod('saved')
              setSelectedCardId(formattedCards[0].id)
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
      setErrorMessage(
        (prev) =>
          prev ||
          'There was an issue processing your payment. Please try again.',
      )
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
      setSelectedCardId('')
      if (paymentStatus !== 'success') {
        setPaymentStatus('idle')
      }
    }
  }, [isOpen, paymentStatus, setPaymentStatus])

  const initialValues: PaymentFormValues = {
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvc: '',
    saveCard: false,
    selectedCardId: '',
  }



  const handleFormSubmit = async (values: PaymentFormValues) => {
    console.log('Form submitted with values (masked):', {
      cardName: values.cardName,
      cardNumber: '****',
      expiry: values.expiry,
      cvc: '***',
      saveCard: values.saveCard,
    })

    try {
      setPaymentStatus('processing')

      let paymentToken: string
      let lastFour: string = ''
      let cardType: string = 'card'

      if (selectedMethod === 'card') {
        const tokenResponse = await createPaymentToken({
          cardNumber: values.cardNumber.replace(/\s/g, ''),
          expiry: values.expiry,
          cvc: values.cvc,
          cardName: values.cardName,
        })

        paymentToken = tokenResponse.token
        lastFour = tokenResponse.lastFour
        cardType = tokenResponse.cardType
      } else {
        paymentToken = selectedCardId
        const selectedCard = savedCards.find(
          (card) => card.id === selectedCardId,
        )
        lastFour = selectedCard?.lastFour || ''
        cardType = selectedCard?.type || 'card'
      }

      const paymentData = {
        paymentToken,
        savePayment: values.saveCard,
        method: selectedMethod,
        lastFour,
        cardType,
        cardName: values.cardName,
      }

      console.log('Secure payment data being sent to parent:', paymentData)
      onConfirm(paymentData)
    } catch (error) {
      console.error('Tokenization failed:', error)
      setPaymentStatus('error')
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Failed to process payment details. Please try again.',
      )
    }
  }

  const getCardIcon = (cardType: string) => {
    switch (cardType.toLowerCase()) {
      case 'visa':
        return Visa
      case 'mastercard':
        return Visa
      case 'amex':
        return Visa
      case 'debit':
        return Visa
      case 'credit':
        return Visa
      default:
        return Visa
    }
  }

  const formatExpiry = (expiry: string) => {
    if (!expiry) return ''
    // Handle different expiry formats
    if (expiry.includes('-')) {
      const [year, month] = expiry.split('-')
      return `${month}/${year.slice(-2)}`
    }
    return expiry.replace('-', '/')
  }

  const handleRetryPayment = () => {
    setShowError(false)
    setErrorMessage('')
    setRetryAttempt((prev) => prev + 1)
    setPaymentStatus('idle')

    setTimeout(() => {
      setFormValid(selectedMethod === 'saved' && selectedCardId !== '')
    }, 100)
  }

  const handleSavedCardSelect = (cardId: string) => {
    setSelectedMethod('saved')
    setSelectedCardId(cardId)
    setFormValid(true)
  }

  const handleNewCardSelect = () => {
    setSelectedMethod('card')
    setSelectedCardId('')
    setFormValid(false)
  }

  const validateForm = (values: PaymentFormValues, errors: any) => {
    if (selectedMethod === 'saved') {
      setFormValid(selectedCardId !== '')
    } else {
      const hasErrors = Object.keys(errors).length > 0
      const allFieldsFilled =
        values.cardName && values.cardNumber && values.expiry && values.cvc
      setFormValid(!hasErrors && !!allFieldsFilled)
    }
  }

  const handleCloseModal = () => {
    if (paymentStatus !== 'processing') {
      setShowError(false)
      setErrorMessage('')
      setRetryAttempt(0)
      setSelectedCardId('')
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
                    {userLoggedIn &&
                      selectedMethod === 'card' &&
                      initialValues.saveCard &&
                      'Your card details have been saved for future payments.'}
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
                    Payment Failed{' '}
                    {retryAttempt > 0 ? `(Attempt ${retryAttempt + 1})` : ''}
                  </h3>
                  <p className={styles.errorMessage}>
                    {errorMessage ||
                      'There was an issue processing your payment. Please try again.'}
                  </p>
                  {retryAttempt > 0 && (
                    <p className={styles.retryNote}>
                      Previous attempts: {retryAttempt}
                    </p>
                  )}
                </div>
                <div className={"d-flex gap-3"}>
                  <button
                    onClick={handleRetryPayment}
                    className={"act-btn act-border-pri-info"}
                  >
                    Try Again
                  </button>
                  <button
                    onClick={handleCloseModal}
                    className={"act-btn act-btn-primary"}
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
                {({ handleSubmit, errors, touched, values, resetForm }) => {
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
                      {/* Saved Payment Methods */}
                      {userLoggedIn && (
                        <>
                          <div className={styles.section}>
                            <h4 className={styles.sectionTitle}>
                              Saved details
                            </h4>
                            {loadingCards ? (
                              <div className={styles.loadingCards}>
                                <p>Loading saved cards...</p>
                              </div>
                            ) : savedCards.length > 0 ? (
                              <div className={styles.savedCardsGrid}>
                                {savedCards.map((card) => (
                                  <div
                                    key={card.id}
                                    className={`${styles.cardOption} ${
                                      selectedMethod === 'saved' &&
                                      selectedCardId === card.id
                                        ? styles.cardOptionSelected
                                        : ''
                                    }`}
                                    onClick={() =>
                                      handleSavedCardSelect(card.id)
                                    }
                                  >
                                    <div className={styles.cardRadio}>
                                      <input
                                        type="radio"
                                        name="savedCard"
                                        checked={
                                          selectedMethod === 'saved' &&
                                          selectedCardId === card.id
                                        }
                                        onChange={() =>
                                          handleSavedCardSelect(card.id)
                                        }
                                      />
                                    </div>
                                    <div className={styles.cardContent}>
                                      <div className={styles.cardHeader}>
                                        <Image
                                          height={20}
                                          width={40}
                                          src={getCardIcon(card.type)}
                                          alt={card.type}
                                          className={styles.cardIcon}
                                        />
                                        <span className={styles.cardType}>
                                          {card.type.charAt(0).toUpperCase() +
                                            card.type.slice(1)}
                                        </span>
                                      </div>
                                      <div className={styles.cardDetails}>
                                        <span className={styles.cardNumber}>
                                          **** {card.lastFour}
                                        </span>
                                        <span className={styles.cardExpiry}>
                                          Expires {formatExpiry(card.expiry)}
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <p className={styles.noCardsMessage}>
                                No saved cards found
                              </p>
                            )}
                          </div>
                          <hr className={styles.sectionDivider} />
                        </>
                      )}

                      {/* Credit/Debit option */}
                      <div className={styles.section}>
                        <h4 className={styles.sectionTitle}>Payment methods</h4>
                        <div
                          className={`${styles.paymentMethodOption} ${
                            selectedMethod === 'card'
                              ? styles.paymentMethodSelected
                              : ''
                          }`}
                          onClick={handleNewCardSelect}
                        >
                          <div className={styles.methodRadio}>
                            <input
                              type="radio"
                              name="paymentMethod"
                              checked={selectedMethod === 'card'}
                              onChange={handleNewCardSelect}
                            />
                          </div>
                          <span className={styles.methodLabel}>
                            Credit/Debit Card
                          </span>
                        </div>
                      </div>

                      {/* Card details form */}
                      {selectedMethod === 'card' && (
                        <div
                          className={`${styles.cardForm} mt-3 myaccount_form`}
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
                              name="cardNumber"
                              id="cardNumber"
                              placeholder=" "
                              component={CardNumberField}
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
                                name="expiry"
                                id="expiry"
                                placeholder="MM/YY"
                                component={ExpiryField}
                              />
                              <label htmlFor="expiry" className="fs-16">
                                Expiry Date (MM/YY)
                              </label>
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
                                onKeyPress={(
                                  e: React.KeyboardEvent<HTMLInputElement>,
                                ) => {
                                  if (
                                    !/[0-9]/.test(e.key) &&
                                    e.key !== 'Backspace'
                                  ) {
                                    e.preventDefault()
                                  }
                                }}
                              />
                              <label htmlFor="cvc">CVC</label>
                              <ErrorMessage
                                name="cvc"
                                component="div"
                                className="text-danger small mt-1"
                              />
                            </div>
                          </div>

                          {/* Save Card Option */}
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

        {/* Footer with Pay Button */}
        {paymentStatus === 'idle' && !showError && (
          <div className={styles.footer}>
            <button
              type="button"
              className={styles.payBtn}
              onClick={() => {
                if (selectedMethod === 'saved' && selectedCardId) {
                  onConfirm({
                    method: 'saved',
                    paymentToken: selectedCardId,
                    savePayment: false,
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
