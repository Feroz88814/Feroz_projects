import React, { useState, useEffect, useCallback, useRef } from 'react'
import styles from '../Salarycomparison/Common/PaymentModal.module.scss'
// import { CommonContext } from '../Components/Common/GlobalContext'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import Image from 'next/image'
import Visa from '../../public/images/SalaryComparison/visa.png'
import Mastercard from '../../public/images/SalaryComparison/master_card.png'
import Amex from '../../public/images/SalaryComparison/Amex.png'
import Discover from '../../public/images/SalaryComparison/discover.png'
import paymentSuccess from '../../public/images/SalaryComparison/payment.png'
import Loader from '../../public/images/SalaryComparison/loader.gif'
import ErrorIcon from '../../public/images/SalaryComparison/Danger_Circle.svg'
import { useWindowSize } from '../Components/Common/Methods'
import {
  resetCardDetails,
  setCardDetails,
  setCardDetailsLoading,
  setUserEmail,
} from '../stores/slices/salarySlice'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../stores/slices/configureStore'
import { BINLookup } from '../utils/binLookup'
import { CommonContext } from '../Components/Common/GlobalContext'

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
  email: string
}

// Authorize.net Accept.js types
interface AcceptJsResponse {
  messages: {
    resultCode: 'Ok' | 'Error'
    message: Array<{
      code: string
      text: string
    }>
  }
  opaqueData: {
    dataDescriptor: string
    dataValue: string
  }
  cardType?: string
}

declare global {
  // eslint-disable-next-line no-unused-vars
  interface Window {
    Accept?: {
      // eslint-disable-next-line no-unused-vars
      dispatchData: (data: any, callback: (response: any) => void) => void
    }
  }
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
      className="form-control act-border-gray fs-20"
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
    const formattedValue = formatCardNumber(e.target.value)
    form.setFieldValue(field.name, formattedValue.replace(/\s/g, ''))
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!/[0-9]/.test(e.key) && e.key !== 'Backspace') {
      e.preventDefault()
    }
  }

  const displayValue = formatCardNumber(field.value)

  return (
    <input
      {...field}
      {...props}
      value={displayValue}
      type="text"
      maxLength={19}
      onChange={handleChange}
      onKeyPress={handleKeyPress}
      className="form-control act-border-gray fs-20"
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
  console.log('--userType--', userType)
  const { userLoggedIn } = React.useContext(CommonContext)
  const dispatch = useDispatch()
  const cardType = useSelector((state: RootState) => state.salary.cardType)
  const { cardDetails } = useSelector((state: RootState) => state.salary)
  const [showSuccess, setShowSuccess] = useState(false)
  const [showError, setShowError] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [formValid, setFormValid] = useState(false)
  const [retryAttempt, setRetryAttempt] = useState(0)
  const [canCloseSuccess, setCanCloseSuccess] = useState(false)
  const [userRole, setUserRole] = React.useState<string | null>(null)
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false)
  const [redirectProgress, setRedirectProgress] = useState(0)
  const [showRedirectMessage, setShowRedirectMessage] = useState(false)
  const contentWrapperRef = useRef<HTMLDivElement>(null)
  
  React.useEffect(() => {
    const type = localStorage.getItem('pathName')
    setUserRole(type || 'executives')
  }, [])

  const { width } = useWindowSize()
  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold

  // Authorize.net Accept.js state
  const [acceptJsLoaded, setAcceptJsLoaded] = useState(false)

  // Redirect timer ref
  const redirectTimerRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (isKeyboardVisible && contentWrapperRef.current) {
      setTimeout(() => {
        contentWrapperRef.current?.scrollTo({
          top: contentWrapperRef.current.scrollHeight,
          behavior: 'smooth',
        })
      }, 100)
    }
  }, [isKeyboardVisible])

  useEffect(() => {
    const handleResize = () => {
      if (!isDesktop) {
        // On mobile, if the visual viewport height is significantly smaller than window height, keyboard is likely open
        const visualViewport = (window as any).visualViewport
        if (visualViewport) {
          const keyboardThreshold = 300 // pixels
          const viewportHeightDiff = window.innerHeight - visualViewport.height
          setIsKeyboardVisible(viewportHeightDiff > keyboardThreshold)
        }
      }
    }

    const visualViewport = (window as any).visualViewport
    if (visualViewport) {
      visualViewport.addEventListener('resize', handleResize)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      if (visualViewport) {
        visualViewport.removeEventListener('resize', handleResize)
      }
      window.removeEventListener('resize', handleResize)
    }
  }, [isDesktop])

  // Enhanced success state with smooth redirect
  useEffect(() => {
    console.log('Payment status changed:', paymentStatus)

    if (paymentStatus === 'success') {
      setShowSuccess(true)
      setShowError(false)
      setErrorMessage('')
      setCanCloseSuccess(false)
      setShowRedirectMessage(true)
      
      // Start the redirect progress animation
      let progress = 0
      const progressInterval = setInterval(() => {
        progress += 100 / 30 // Complete in 3 seconds (30 * 100ms)
        setRedirectProgress(Math.min(progress, 100))
        
        if (progress >= 100) {
          clearInterval(progressInterval)
          setCanCloseSuccess(true)
          
      
            handleAutoRedirect()
          
        }
      }, 100)

      return () => {
        clearInterval(progressInterval)
        if (redirectTimerRef.current) {
          clearTimeout(redirectTimerRef.current)
        }
      }
    } else if (paymentStatus === 'error') {
      setShowError(true)
      setShowSuccess(false)
      setShowRedirectMessage(false)
      setRedirectProgress(0)
      setErrorMessage(
        (prev) =>
          prev ||
          'There was an issue processing your payment. Please try again.',
      )
    } else {
      setShowSuccess(false)
      setShowError(false)
      setShowRedirectMessage(false)
      setRedirectProgress(0)
      setErrorMessage('')
    }
  }, [paymentStatus])

  // Handle auto redirect
  const handleAutoRedirect = useCallback(() => {
    console.log('Starting auto-redirect process...')
    
    // Add a small delay before actual redirect for smooth transition
    redirectTimerRef.current = setTimeout(() => {
      console.log('Executing auto-redirect...')
      // This will be handled by the parent component (MainForm)
      // The actual redirect logic remains in MainForm's useEffect
    }, 500)
  }, [])

  // BIN Lookup function
  const lookupBIN = useCallback(
    async (cardNumber: string) => {
      if (!cardNumber || cardNumber.length < 6) {
        dispatch(resetCardDetails())
        return
      }

      dispatch(setCardDetailsLoading(true))

      try {
        const binData = await BINLookup.getCardDetails(cardNumber)

        if (binData && binData.Status === 'SUCCESS') {
          dispatch(
            setCardDetails({
              scheme: binData.Scheme || '',
              type: binData.Type || '',
              issuer: binData.Issuer || '',
              cardTier: binData.CardTier || '',
              country: binData.Country?.Name || '',
              loading: false,
            }),
          )
        } else {
          dispatch(resetCardDetails())
        }
      } catch (error) {
        console.warn('BIN lookup failed:', error)
        dispatch(resetCardDetails())
      }
    },
    [dispatch],
  )

  // Load Authorize.net Accept.js
  useEffect(() => {
    const loadAcceptJs = () => {
      console.log(' Loading Accept.js script...')

      if (typeof window !== 'undefined' && !window.Accept) {
        const script = document.createElement('script')
        script.type = 'text/javascript'

        // Dynamically load the correct Accept.js script based on environment
        if (
          window.location.hostname === 'localhost' ||
          process.env.NEXT_PUBLIC_AUTHNET_ENV === 'SANDBOX'
        ) {
          script.src = 'https://jstest.authorize.net/v1/Accept.js'
          console.log('Using sandbox/test environment')
        } else {
          script.src = 'https://js.authorize.net/v1/Accept.js'
          console.log('Using live/production environment')
        }

        script.charset = 'utf-8'

        script.onload = () => {
          console.log('Accept.js loaded successfully')
          setAcceptJsLoaded(true)
        }

        script.onerror = (error) => {
          console.error(' Failed to load Accept.js:', error)
          setAcceptJsLoaded(false)
        }

        document.head.appendChild(script)
      } else {
        setAcceptJsLoaded(true)
      }
    }

    if (isOpen) {
      loadAcceptJs()
    }
  }, [isOpen])

  // Reset states when modal closes
  useEffect(() => {
    if (!isOpen) {
      setShowSuccess(false)
      setShowError(false)
      setErrorMessage('')
      setFormValid(false)
      setRetryAttempt(0)
      setCanCloseSuccess(false)
      setIsKeyboardVisible(false)
      setShowRedirectMessage(false)
      setRedirectProgress(0)
      if (paymentStatus !== 'success') {
        setPaymentStatus('idle')
      }
    }
  }, [isOpen, paymentStatus, setPaymentStatus, dispatch])

  const initialValues: PaymentFormValues = {
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvc: '',
    email: '',
  }

  const processPaymentWithAuthorizeNet = async (
    values: PaymentFormValues,
  ): Promise<any> => {
    return new Promise((resolve, reject) => {
      console.log('=== PAYMENT DEBUG START ===')

      // For mock payments in development
      if (
        typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1' ||
        window.location.hostname === '192.168.29.80')
      ) {
        console.log('Local development - using mock payment')

        setTimeout(() => {
          const mockOpaqueData = {
            dataDescriptor: 'COMMON.ACCEPT.INAPP.PAYMENT',
            dataValue: 'mock_' + Math.random().toString(36).substr(2, 16),
          }

          console.log(
            'Mock payment successful with opaque data:',
            mockOpaqueData,
          )
          resolve({
            opaqueData: mockOpaqueData,
            cardType: cardType || 'Visa',
            cardName: values.cardName,
          })
        }, 1500)
        return
      }

      // Real payment processing for production
      if (!window.Accept || !acceptJsLoaded) {
        reject(new Error('Payment system not loaded. Please try again.'))
        return
      }

      const cardData = {
        cardNumber: values.cardNumber.replace(/\s/g, ''),
        month: values.expiry.split('/')[0],
        year: `20${values.expiry.split('/')[1]}`,
        cardCode: values.cvc,
      }

      const authData = {
        clientKey: process.env.NEXT_PUBLIC_AUTHORIZE_NET_CLIENT_KEY,
        apiLoginID: process.env.NEXT_PUBLIC_AUTHORIZE_NET_API_LOGIN_ID,
      }
      console.log(
        'authdata.clientkey',
        authData.clientKey,
        'authdata.apiLoginID',
        authData.apiLoginID,
      )

      const secureData = { authData, cardData }

      console.log('Calling Accept.dispatchData...')

      window.Accept.dispatchData(secureData, (response: AcceptJsResponse) => {
        console.log('Accept.js response received:', response)

        if (response.messages.resultCode === 'Error') {
          const errorMessage =
            response.messages.message[0]?.text || 'Payment processing failed'
          console.error('Payment failed:', errorMessage)
          reject(new Error(errorMessage))
        } else {
          console.log('Payment successful! Opaque data:', response.opaqueData)
          resolve({
            opaqueData: response.opaqueData,
            cardType: cardType || response.cardType,
            cardName: values.cardName,
          })
        }
      })
    })
  }

  const handleFormSubmit = async (values: PaymentFormValues) => {
    if (values.email) {
      dispatch(setUserEmail(values.email))
      sessionStorage.setItem('userEmailForNotification', values.email)
    }
    setPaymentStatus('processing')

    try {
      // Process payment with Authorize.net
      const paymentResult = await processPaymentWithAuthorizeNet(values)

      const paymentData = {
        ...values,
        ...paymentResult,
        payment_gateway: 'authorize_net',
        otsToken: paymentResult.opaqueData.dataValue,
        userEmail: values.email,
        card_type: cardType || 'unknown',
      }
      console.log('OTS Token being sent:', paymentResult.opaqueData?.dataValue)

      console.log('Payment data being sent:', paymentData)
      onConfirm(paymentData)
    } catch (error: any) {
      console.error('Payment processing error:', error)
      setPaymentStatus('error')
      setErrorMessage(
        error.message || 'Payment processing failed. Please try again.',
      )
    }
  }

  const getCardIcon = (cardType: string) => {
    switch (cardType.toLowerCase()) {
      case 'visa':
        return Visa
      case 'mastercard':
        return Mastercard
      case 'american express':
      case 'amex':
        return Amex
      case 'discover':
        return Discover
      case 'debit':
        return Visa
      case 'credit':
        return Visa
      default:
        return Visa
    }
  }

  const handleRetryPayment = () => {
    setShowError(false)
    setErrorMessage('')
    setRetryAttempt((prev) => prev + 1)
    setPaymentStatus('idle')
  }

  const PaymentSchema = Yup.object().shape({
    email: Yup.string()
      .email('Invalid email address')
      .required('Email is required'),

    cardName: Yup.string().required('Name on card is required'),
    cardNumber: Yup.string()
      .matches(/^[0-9]{15,16}$/, 'Card number must be 15 or 16 digits')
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
  })

  const validateForm = (values: PaymentFormValues, errors: any) => {
    const hasErrors = Object.keys(errors).length > 0
    const allFieldsFilled =
      values.cardName &&
      values.cardNumber &&
      values.expiry &&
      values.cvc &&
      values.email
    setFormValid(!hasErrors && !!allFieldsFilled)
  }

  const handleCloseModal = () => {
    if (paymentStatus === 'success' && !canCloseSuccess) {
      return
    }
    if (paymentStatus !== 'processing') {
      setShowError(false)
      setErrorMessage('')
      setRetryAttempt(0)
      setCanCloseSuccess(false)
      setShowRedirectMessage(false)
      setRedirectProgress(0)
      setPaymentStatus('idle')
      closeModal()
    }
  }

  // Don't render anything if not open
  if (!isOpen) return null

  const useBINLookup = (cardNumber: string) => {
    useEffect(() => {
      const cleanNumber = cardNumber.replace(/\D/g, '')
      if (cleanNumber.length >= 6) {
        const debouncedLookup = setTimeout(() => {
          lookupBIN(cardNumber)
        }, 500)
        return () => clearTimeout(debouncedLookup)
      } else {
        dispatch(resetCardDetails())
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [cardNumber, lookupBIN, dispatch])
  }

  // Form validation effect
  const useFormValidation = (values: PaymentFormValues, errors: any) => {
    useEffect(() => {
      validateForm(values, errors)
    }, [values, errors])
  }

  return (
    <>
      {/* Payment Modal */}
      {isOpen && (
        <div className={styles.overlay}>
          <div className={styles.drawer}>
            {/* Header */}
            <div className={`${styles.header} border-bottom p-3`}>
              <h2>Payment Details</h2>
              <button
                onClick={handleCloseModal}
                className={styles.closeBtn}
                disabled={
                  paymentStatus === 'processing' ||
                  (paymentStatus === 'success' && !canCloseSuccess)
                }
              >
                ✕
              </button>
            </div>

            <div className={styles.contentWrapper} ref={contentWrapperRef}>
              {paymentStatus === 'processing' && (
                <div
                  className={`${styles.processingContainer} ${styles.fadeIn}`}
                >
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
                    <div className={styles.processingContent}>
                      <h3 className={styles.processingTitle}>
                        Securely Processing Your Payment
                      </h3>

                      <div className={styles.securityMessage}>
                        <span className={styles.lockIcon}>🔒</span>
                        <span>Your payment is secured with Authorize.net</span>
                      </div>

                      <p className={styles.processingMessage}>
                        {`Don't close the payment window and go back`}
                      </p>

                      {/* Progress Bar */}
                      <div className={styles.progressContainer}>
                        <div className={styles.progressBar}>
                          <div className={styles.progressFill}></div>
                        </div>
                        <div className={styles.progressText}>
                          <span className={styles.loadingText}>Processing</span>
                          <span className={styles.progressDots}>
                            <span className={styles.dot}></span>
                            <span className={styles.dot}></span>
                            <span className={styles.dot}></span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Enhanced Success State with Smooth Redirect */}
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
                      <h3 className={styles.successTitle}>
                        Payment Successful!
                      </h3>
                      <p className={styles.successMessage}>
                        Your payment has been processed successfully.
                        <br />
                        {showRedirectMessage && (
                          <span className={styles.redirectMessage}>
                            Preparing your results...
                          </span>
                        )}
                      </p>
                    </div>
                    
                    {/* Enhanced Progress Bar for Redirect */}
                    <div className={styles.redirectProgressContainer}>
                      <div className={styles.redirectProgressBar}>
                        <div 
                          className={styles.redirectProgressFill}
                          style={{ width: `${redirectProgress}%` }}
                        ></div>
                      </div>
                      <div className={styles.redirectProgressText}>
                        <span>Redirecting in {Math.ceil((100 - redirectProgress) / 33.3)}s</span>
                      </div>
                    </div>

                    {/* Additional Success Details */}
                    <div className={styles.successDetails}>
                      <div className={styles.successDetailItem}>
                        <span className={styles.detailIcon}>✓</span>
                        <span>Payment confirmed</span>
                      </div>
                      <div className={styles.successDetailItem}>
                        <span className={styles.detailIcon}>✓</span>
                        <span>Generating your salary comparison</span>
                      </div>
                      <div className={styles.successDetailItem}>
                        <span className={styles.detailIcon}>
                          {redirectProgress >= 100 ? '✓' : '⏳'}
                        </span>
                        <span>Redirecting to dashboard</span>
                      </div>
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
                        {retryAttempt > 0
                          ? `(Attempt ${retryAttempt + 1})`
                          : ''}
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
                  {!acceptJsLoaded && (
                    <div className={styles.loadingMessage}>
                      <p>Loading secure payment system...</p>
                    </div>
                  )}

                  <Formik
                    key={retryAttempt}
                    initialValues={initialValues}
                    validationSchema={PaymentSchema}
                    onSubmit={handleFormSubmit}
                    validateOnChange={true}
                    validateOnBlur={true}
                  >
                    {({ handleSubmit, errors, values, resetForm }) => {
                      // eslint-disable-next-line react-hooks/rules-of-hooks
                      useEffect(() => {
                        if (retryAttempt > 0) {
                          resetForm()
                        }
                      }, [resetForm])

                      // eslint-disable-next-line react-hooks/rules-of-hooks
                      useBINLookup(values.cardNumber)
                      // eslint-disable-next-line react-hooks/rules-of-hooks
                      useFormValidation(values, errors)

                      return (
                        <Form
                          onSubmit={handleSubmit}
                          id="payment-form"
                          className={styles.paymentForm}
                        >
                          {/* Payment methods section - Credit/Debit Card always selected by default */}
                          <div className={styles.section}>
                            <h4 className={styles.sectionTitle}>
                              Payment methods
                            </h4>
                            <div
                              className={`${styles.paymentMethodOption} ${styles.paymentMethodSelected}`}
                            >
                              <div className={styles.methodRadio}>
                                <input
                                  type="radio"
                                  name="paymentMethod"
                                  checked={true}
                                  readOnly
                                />
                              </div>
                              <span className={styles.methodLabel}>
                                Credit/Debit Card
                              </span>
                            </div>
                          </div>

                       <div className={`${styles.form_boder} border-top mt-4`}></div>
                     
                          <div className="myaccount_form mt-5 w-100">
                              <h2 className='fs-18 fw-bolder'>Card Deatils</h2>
                            {/* Name on Card */}
                            <div className="col-md-12 mb-3 form-floating form-group ">
                              <Field
                                type="text"
                                name="cardName"
                                id="cardName"
                                className="form-control act-border-gray fs-20"
                                placeholder="Jordan Blake"
                              />
                              <label
                                htmlFor="floatingInput"
                                className={`${styles.form_label} form-label fs-16`}
                              >
                                Name on card
                                <span className="text-danger">* </span>
                              </label>
                              <ErrorMessage
                                name="cardName"
                                component="div"
                                className="text-danger small mt-1"
                              />
                            </div>

                            {/* Card Number */}
                            <div className="col-md-12 mb-3 form-floating form-group position-relative">
                              <Field
                                name="cardNumber"
                                id="cardNumber"
                                placeholder="8989 5678 5678 8923"
                                component={CardNumberField}
                              />
                              <label
                                htmlFor="floatingInput"
                                className={`${styles.form_label} form-label fs-16`}
                              >
                                Card Number
                                <span className="text-danger">* </span>
                              </label>
                              {cardDetails.scheme && (
                                <div className="position-absolute top-0 end-0 mt-3 me-3">
                                  {cardDetails.loading ? (
                                    <div className={styles.cardLoadingSpinner}>
                                      <div
                                        className="spinner-border spinner-border-sm"
                                        role="status"
                                      >
                                        <span className="visually-hidden">
                                          Loading...
                                        </span>
                                      </div>
                                    </div>
                                  ) : (
                                    <Image
                                      src={getCardIcon(cardDetails.scheme)}
                                      alt={cardDetails.scheme}
                                      width={40}
                                      height={25}
                                      className={styles.cardSchemeIcon}
                                      onLoad={() =>
                                        console.log('Card icon loaded')
                                      }
                                      onError={() =>
                                        console.error(
                                          'Card icon failed to load',
                                        )
                                      }
                                    />
                                  )}
                                </div>
                              )}
                              <ErrorMessage
                                name="cardNumber"
                                component="div"
                                className="text-danger small mt-1"
                              />
                            </div>

                            {/* Expiry and CVC */}
                            <div className="col-md-12">
                              <div className="row">
                                <div className="col-md-6 mb-3 form-floating form-group ">
                                  <Field
                                    name="expiry"
                                    id="expiry"
                                    placeholder="09/26"
                                    component={ExpiryField}
                                  />
                                  <label
                                    htmlFor="floatingInput"
                                    className={`form-label fs-16`}
                                  >
                                    Expiry Date(MM/YY)
                                    <span className="text-danger">* </span>
                                  </label>
                                  <ErrorMessage
                                    name="expiry"
                                    component="div"
                                    className="text-danger small mt-1"
                                  />
                                </div>

                                <div className="col-md-6 mb-3 form-floating form-group ">
                                  <Field
                                    type="text"
                                    name="cvc"
                                    id="cvc"
                                    className="form-control act-border-gray fs-20"
                                    placeholder="000"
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
                                  <label
                                    htmlFor="floatingInput"
                                    className={`form-label fs-16`}
                                  >
                                    CVC
                                    <span className="text-danger">* </span>
                                  </label>
                                  <ErrorMessage
                                    name="cvc"
                                    component="div"
                                    className="text-danger small mt-1"
                                  />
                                </div>
                              </div>
                            </div>

                            <div className="col-md-12 mb-3 form-floating form-group position-relative">
                              <Field
                                type="email"
                                name="email"
                                id="email"
                                className="form-control act-border-gray fs-20 pe-5"
                                placeholder="your@email.com"
                              />
                              <label
                                htmlFor="email"
                                className={`${styles.form_label} form-label fs-16`}
                              >
                                Email Address
                                <span className="text-danger">* </span>
                              </label>

                              <ErrorMessage
                                name="email"
                                component="div"
                                className="text-danger small mt-1"
                              />
                            </div>
                          </div>

                          <div className="row mt-4">
                            <div className="col-md-12">
                              <div
                                className={` comparisonHeading p-3 border rounded`}
                              >
                                <div className="d-flex justify-content-between align-items-center">
                                  <span className="fs-18 fw-semibold">
                                    Total Amount to pay
                                  </span>
                                  <span className="linearheading_act-textgradient--slide__pJA7Q fs-24 fw-semibold">
                                    {userRole === 'companies' ||
                                    userType === 'companies'
                                      ? '$100'
                                      : '$25'}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Mobile Payment Button - Only shown on mobile */}
                          {!isDesktop && (
                            <div
                              className={`${styles.mobilePaymentButton}`}
                              style={{
                                paddingBottom:
                                  userLoggedIn && !isDesktop
                                    ? '140px'
                                    : !userLoggedIn && !isDesktop
                                      ? '60px'
                                      : '',
                              }}
                            >
                              <button
                                type="submit"
                                className={`${styles.payBtn} act-btn act-border-pri-info w-100`}
                                disabled={!formValid || !acceptJsLoaded}
                              >
                                {!acceptJsLoaded
                                  ? 'Loading...'
                                  : 'Make Payment →'}
                              </button>
                            </div>
                          )}
                        </Form>
                      )
                    }}
                  </Formik>
                </div>
              )}
            </div>

            {/* Desktop Footer - Only shown on desktop */}
            {isDesktop && paymentStatus === 'idle' && !showError && (
              <div className={`${styles.footer}`}>
                <button
                  type="button"
                  className={`${styles.payBtn} act-btn act-border-pri-info w-100`}
                  onClick={() => {
                    const form = document.getElementById(
                      'payment-form',
                    ) as HTMLFormElement
                    if (form) {
                      form.dispatchEvent(
                        new Event('submit', {
                          cancelable: true,
                          bubbles: true,
                        }),
                      )
                    }
                  }}
                  disabled={!formValid || !acceptJsLoaded}
                >
                  {!acceptJsLoaded ? 'Loading...' : 'Make Payment →'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default PaymentModal