import React, { useState, useEffect, useCallback } from 'react'
import styles from '../Salarycomparison/Common/PaymentModal.module.scss'
import { CommonContext } from '../Components/Common/GlobalContext'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import Image from 'next/image'
import Visa from '../../public/images/SalaryComparison/visa.png'
import Mastercard from '../../public/images/SalaryComparison/master_card.png' // Assuming you have this image
import Amex from '../../public/images/SalaryComparison/Amex.png' // Assuming you have this image
import Discover from '../../public/images/SalaryComparison/discover.png' // Assuming you have this image
import Delete from '../../public/images/svg/dashboard/trash3.svg'
import paymentSuccess from '../../public/images/SalaryComparison/payment.png'
import Loader from '../../public/images/SalaryComparison/loader.gif'
import ErrorIcon from '../../public/images/SalaryComparison/Danger_Circle.svg'
import { getCardDetails, updatePayStatus } from '../pages/api/salaryComparison'
import CustomModal from '../Components/Common/modal'
import { useWindowSize } from '../Components/Common/Methods'
import {
  resetCardDetails,
  setCardDetails,
  setCardDetailsLoading,
  setUserEmail,
} from '../stores/slices/salarySlice'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../stores/slices/configureStore'
// import WarningSign from '../Components/Common/WarningSign'
import { BINLookup } from '../utils/binLookup'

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
  email?: string
}

interface SavedCard {
  id: string
  type: string
  lastFour: string
  expiry: string
  name: string
  savedAt: string
  card_number?: string
  customer_profile_id?: string
  customer_payment_profile_id?: string
  email?: string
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
      dispatchData: (
        // eslint-disable-next-line no-unused-vars
        data: any,
        // eslint-disable-next-line no-unused-vars
        callback: (response: any) => void,
      ) => void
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
    
    // Handle American Express (15 digits: 4-6-5 format)
    if (numbers.length <= 15) {
      if (numbers.length <= 4) {
        return numbers
      } else if (numbers.length <= 10) {
        return `${numbers.slice(0, 4)} ${numbers.slice(4, 10)}`
      } else {
        return `${numbers.slice(0, 4)} ${numbers.slice(4, 10)} ${numbers.slice(10, 15)}`
      }
    } 
    // Handle other cards (16 digits: 4-4-4-4 format)
    else {
      return numbers.replace(/(\d{4})/g, '$1 ').trim()
    }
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

const CardMenu: React.FC<{
  card: SavedCard
  // eslint-disable-next-line no-unused-vars
  onDelete: (card: SavedCard) => void
}> = ({ card, onDelete }) => {
  const [showMenu, setShowMenu] = useState(false)
  const menuRef = React.useRef<HTMLDivElement>(null)

  const handleMenuButtonClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setShowMenu((prev) => !prev)
  }

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    onDelete(card)
    setShowMenu(false)
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false)
      }
    }

    if (showMenu) {
      document.addEventListener('click', handleClickOutside)
      return () => {
        document.removeEventListener('click', handleClickOutside)
      }
    }
  }, [showMenu])

  return (
    <div
      className={styles.cardMenu}
      ref={menuRef}
      onClick={(e) => e.stopPropagation()}
    >
      <button className={styles.menuButton} onClick={handleMenuButtonClick}>
        <span className={styles.menuDots}>•••</span>
      </button>

      {showMenu && (
        <div
          className={styles.menuDropdown}
          onClick={(e) => e.stopPropagation()}
        >
          <button className={styles.menuItem} onClick={handleDeleteClick}>
            <span className={styles.deleteIcon}>
              <Image src={Delete} alt={'Delete'} width={16} height={20} />
            </span>
            Delete Card
          </button>
        </div>
      )}
    </div>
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
  const [selectedMethod, setSelectedMethod] = useState<'saved' | 'card'>(
    userLoggedIn ? 'saved' : 'card',
  )
  const dispatch = useDispatch()
  const cardType = useSelector((state: RootState) => state.salary.cardType)
  const { cardDetails } = useSelector((state: RootState) => state.salary)
  const [selectedCardId, setSelectedCardId] = useState<string>('')
  const [showSuccess, setShowSuccess] = useState(false)
  const [showError, setShowError] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [savedCards, setSavedCards] = useState<SavedCard[]>([])
  const [formValid, setFormValid] = useState(false)
  const [retryAttempt, setRetryAttempt] = useState(0)
  const [loadingCards, setLoadingCards] = useState(false)

  const [userRole, setUserRole] = React.useState<string | null>(null)

  React.useEffect(() => {
    const type = localStorage.getItem('pathName')
    setUserRole(type || 'executives')
  }, [])
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [cardToDelete, setCardToDelete] = useState<SavedCard | null>(null)
  const [deletingCard, setDeletingCard] = useState(false)
  const { width } = useWindowSize()
  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold
  // Authorize.net Accept.js state
  const [acceptJsLoaded, setAcceptJsLoaded] = useState(false)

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
          // Sandbox / Test environment
          script.src = 'https://jstest.authorize.net/v1/Accept.js'
          console.log('Using sandbox/test environment')
        } else {
          // Production / Live environment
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

  // Load saved cards from API for logged-in users
  const fetchSavedCards = async () => {
    if (userLoggedIn && isOpen) {
      setLoadingCards(true)
      try {
        const response = await getCardDetails(userType)
        console.log('API response for saved cards:', response)

        // Fix: The data is an array with one element that contains the cards array
        const cardsData =
          response?.data &&
          Array.isArray(response.data) &&
          response.data.length > 0
            ? response.data[0]
            : []

        console.log('Extracted cards data:', cardsData)

        if (Array.isArray(cardsData) && cardsData.length > 0) {
          const formattedCards: SavedCard[] = cardsData
            .map((card: any, index: number) => {
              // Only use data that actually exists in the API response
              const formattedCard: SavedCard = {
                id: card._id || card.id || `card-${index}-${Date.now()}`,
                type: card.card_type?.toLowerCase() || 'visa',
                lastFour: '',
                expiry: card.expiration_date || card.expiry || '',
                name: card.name_on_card || card.name || '',
                email: card.email || '',
                savedAt:
                  card.createdAt || card.savedAt || new Date().toISOString(),
                card_number: card.card_number || '',
                customer_profile_id: card.customer_profile_id || '',
                customer_payment_profile_id:
                  card.customer_payment_profile_id || '',
              }

              // Extract last four digits - check for customer_payment_profile_id as fallback
              if (card.card_number) {
                const cleanNumber = card.card_number
                  .replace(/\s/g, '')
                  .replace(/\*/g, '')
                formattedCard.lastFour = cleanNumber.slice(-4)
              } else if (card.last_four_digits) {
                formattedCard.lastFour = card.last_four_digits.toString()
              } else if (card.lastFour) {
                formattedCard.lastFour = card.lastFour.toString()
              } else if (card.customer_payment_profile_id) {
                // Use the payment profile ID as fallback for display
                formattedCard.lastFour =
                  card.customer_payment_profile_id.slice(-4)
              } else if (card._id) {
                // Use the last 4 of the _id as final fallback
                formattedCard.lastFour = card._id.slice(-4)
              }

              // If we still don't have lastFour, don't create the card
              if (!formattedCard.lastFour) {
                console.warn('Skipping card - no last four digits found:', card)
                return null
              }

              return formattedCard
            })
            .filter((card: any): card is SavedCard => card !== null) // Remove null cards

          console.log('Formatted cards:', formattedCards)

          if (formattedCards.length > 0) {
            setSavedCards(formattedCards)
            setSelectedMethod('saved')
            setSelectedCardId(formattedCards[0].id)
            setFormValid(true)
          } else {
            console.log('No valid cards found after formatting')
            setSavedCards([])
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

  useEffect(() => {
    if (isOpen && userLoggedIn) {
      fetchSavedCards()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
  }, [isOpen, paymentStatus, setPaymentStatus, dispatch])

  const initialValues: PaymentFormValues = {
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvc: '',
    saveCard: false,
    selectedCardId: '',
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
          window.location.hostname === '127.0.0.1')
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
            saveCard: values.saveCard,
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

      // const authData = {
      //   clientKey:
      //     '49nRa4vyWsU7K6ED6hs7KA7J3U7A5Cuu6AT5Xn2fEgK72eQXp6cMhPzdngZDCsd8',
      //   apiLoginID: '6Lbqj6w7G8EB',
      // }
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
            saveCard: values.saveCard,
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
        save_payment_details: values.saveCard,
        selectedCardId: selectedMethod === 'saved' ? selectedCardId : undefined,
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

  const formatExpiry = (expiry: string) => {
    if (!expiry) return ''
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

  // Delete card functionality
  const handleDeleteCard = (card: SavedCard) => {
    setCardToDelete(card)
    setShowDeleteModal(true)
  }

  const confirmDeleteCard = async () => {
    if (!cardToDelete) return

    setDeletingCard(true)
    try {
      await updatePayStatus(cardToDelete.id, userType)
      const updatedCards = savedCards.filter(
        (card) => card.id !== cardToDelete.id,
      )
      setSavedCards(updatedCards)
      if (selectedCardId === cardToDelete.id) {
        if (updatedCards.length > 0) {
          setSelectedCardId(updatedCards[0].id)
        } else {
          setSelectedMethod('card')
          setSelectedCardId('')
          setFormValid(false)
        }
      }

      setShowDeleteModal(false)
      setCardToDelete(null)
      setErrorMessage('Card deleted successfully')
      setTimeout(() => setErrorMessage(''), 3000)
    } catch (error) {
      console.error('Error deleting card:', error)
      setErrorMessage('Failed to delete card. Please try again.')
    } finally {
      setDeletingCard(false)
    }
  }

  const closeDeleteModal = () => {
    setShowDeleteModal(false)
    setCardToDelete(null)
  }

  const PaymentSchema = Yup.object().shape({
    email: Yup.string()
      .email('Invalid email address')
      .required('Email is required for new users'),

    cardName:
      selectedMethod === 'card'
        ? Yup.string().required('Name on card is required')
        : Yup.string(),
    cardNumber:
      selectedMethod === 'card'
        ? Yup.string()
             .matches(/^[0-9]{15,16}$/, 'Card number must be 15 or 16 digits')
            .required('Card number is required')
        : Yup.string(),
    expiry:
      selectedMethod === 'card'
        ? Yup.string()
            .matches(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Use MM/YY format')
            .test('is-valid-expiry', 'Card has expired', function (value) {
              if (!value) return false

              const [month, year] = value.split('/')
              const expiryDate = new Date(
                2000 + parseInt(year),
                parseInt(month) - 1,
              )
              const currentDate = new Date()

              return expiryDate > currentDate
            })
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

  const validateForm = (values: PaymentFormValues, errors: any) => {
    if (selectedMethod === 'saved') {
      setFormValid(selectedCardId !== '')
    } else {
      const hasErrors = Object.keys(errors).length > 0
      const allFieldsFilled = !userLoggedIn
        ? values.cardName &&
          values.cardNumber &&
          values.expiry &&
          values.cvc &&
          values.email
        : values.cardName && values.cardNumber && values.expiry && values.cvc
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

  // Don't render anything if not open and no delete modal
  if (!isOpen && !showDeleteModal) return null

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
      {/* Payment Modal - Only show when not showing delete confirmation */}
      {isOpen && !showDeleteModal && (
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
              {/* Enhanced Processing State with Progress Bar */}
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

                      <p className={styles.processingMessage}>
                        {`We're securely processing your payment through our PCI-DSS compliant payment gateway.`}
                        <br />
                        <strong>{`Please don't close this window`}</strong> -
                        This may take a few moments.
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
                      <h3 className={styles.successTitle}>
                        Payment Successful!
                      </h3>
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
                                              height={24}
                                              width={36}
                                              src={getCardIcon(card.type)}
                                              alt={card.type}
                                              className={styles.cardIcon}
                                            />
                                            <div className={styles.cardInfo}>
                                              <span className={styles.cardType}>
                                                {card.type
                                                  .charAt(0)
                                                  .toUpperCase() +
                                                  card.type.slice(1)}
                                              </span>
                                              <span
                                                className={styles.cardNumber}
                                              >
                                                •••• {card.lastFour}
                                              </span>
                                            </div>
                                            <span className={styles.cardExpiry}>
                                              {formatExpiry(card.expiry)}
                                            </span>
                                          </div>
                                        </div>
                                        <CardMenu
                                          card={card}
                                          onDelete={handleDeleteCard}
                                        />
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
                            <h4 className={styles.sectionTitle}>
                              Payment methods
                            </h4>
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
                            <div className="myaccount_form row mt-4">
                              {/* Name on Card */}
                              <div className="col-md-12 mb-3 form-floating form-group ">
                                {/* <label htmlFor="cardName" className="form-label fw-medium">
                                  Name on card
                                </label> */}
                                <Field
                                  type="text"
                                  name="cardName"
                                  id="cardName"
                                  className="form-control act-border-gray fs-20"
                                  placeholder="Jordan Blake"
                                />
                                <label
                                  htmlFor="floatingInput"
                                  className="form-label fs-16"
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
                                {/* <label
                                  htmlFor="cardNumber"
                                  className="form-label fw-medium"
                                >
                                  Card Number
                                </label> */}
                                <Field
                                  name="cardNumber"
                                  id="cardNumber"
                                  placeholder="8989 5678 5678 8923"
                                  component={CardNumberField}
                                />
                                <label
                                  htmlFor="floatingInput"
                                  className="form-label fs-16"
                                >
                                  Card Number
                                  <span className="text-danger">* </span>
                                </label>
                                {cardDetails.scheme && (
                                  <div className="position-absolute top-0 end-0 mt-3 me-3">
                                    {cardDetails.loading ? (
                                      // Show spinner while loading
                                      <div
                                        className={styles.cardLoadingSpinner}
                                      >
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
                                      // Show card icon when loaded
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
                                    {/* <label
                                      htmlFor="expiry"
                                      className="form-label fw-medium"
                                    >
                                      Expiry Date
                                    </label> */}
                                    <Field
                                      name="expiry"
                                      id="expiry"
                                      placeholder="09/26"
                                      component={ExpiryField}
                                    />
                                    <label
                                      htmlFor="floatingInput"
                                      className="form-label fs-16"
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
                                    {/* <label
                                      htmlFor="cvc"
                                      className="form-label fw-medium"
                                    >
                                      CVC
                                    </label> */}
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
                                      className="form-label fs-16"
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
                                  className="form-control act-border-gray fs-20 pe-5" // Add right padding for the icon
                                  placeholder="your@email.com"
                                />
                                <label
                                  htmlFor="email"
                                  className="form-label fs-16"
                                >
                                  Email Address
                                  <span className="text-danger">* </span>
                                </label>

                                {/* Warning sign positioned in top-right corner inside the input */}
                                {/* <div className="position-absolute top-50 end-0 translate-middle-y me-3">
                                    <WarningSign
                                      message="The report you see after payment will also be sent to this email address"
                                      placement="top"
                                    />
                                  </div> */}

                                <ErrorMessage
                                  name="email"
                                  component="div"
                                  className="text-danger small mt-1"
                                />
                              </div>

                              {/* Save Card Option */}
                              {userLoggedIn && (
                                <div className="col-md-12">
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
                                </div>
                              )}
                            </div>
                          )}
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
                        </Form>
                      )
                    }}
                  </Formik>
                </div>
              )}
            </div>

            {paymentStatus === 'idle' && !showError && (
              <div
                className={`${styles.footer} `}
                style={{
                  paddingBottom: userLoggedIn && !isDesktop ? '90px' : '',
                }}
              >
                <button
                  type="button"
                  className={styles.payBtn}
                  onClick={() => {
                    if (selectedMethod === 'saved' && selectedCardId) {
                      // Find the selected card from savedCards
                      const selectedCard = savedCards.find(
                        (card) => card.id === selectedCardId,
                      )

                      if (selectedCard) {
                        const savedCardPaymentData = {
                          method: 'saved',
                          savedCardId: selectedCardId,
                          save_card: true,
                          customerProfileId: selectedCard.customer_profile_id,
                          paymentProfileId:
                            selectedCard.customer_payment_profile_id,
                          name_on_card: selectedCard.name,
                          card_type: selectedCard.type,
                          amount: 25.0,
                          email: selectedCard.email,
                        }
                        if (selectedCard.email) {
                          sessionStorage.setItem(
                            'savedCardEmailFromPayment',
                            selectedCard.email,
                          )
                          console.log(
                            'Stored saved card email for report:',
                            selectedCard.email,
                          )
                        }
                        onConfirm(savedCardPaymentData)
                      }
                    } else {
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
                    }
                  }}
                  disabled={
                    !formValid || (selectedMethod === 'card' && !acceptJsLoaded)
                  }
                >
                  {selectedMethod === 'card' && !acceptJsLoaded
                    ? 'Loading...'
                    : 'Make Payment →'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <CustomModal
        isOpen={showDeleteModal}
        closeModal={closeDeleteModal}
        dynamicClass="act-modal-sm"
        backdrop="static"
        keyboard={false}
        content={
          <div className="text-center">
            <div className={styles.deleteModalIcon}>
              <Image src={ErrorIcon} alt="Delete Card" width={48} height={48} />
            </div>
            <h4 className="fw-semibold mb-3">Delete Card</h4>
            <p className="text-muted mb-4">
              Are you sure you want to delete this card ending with{' '}
              <strong>{cardToDelete?.lastFour}</strong>? This action cannot be
              undone.
            </p>
            <div className="d-flex gap-3 justify-content-center">
              <button
                className="btn btn-outline-secondary"
                onClick={closeDeleteModal}
                disabled={deletingCard}
              >
                Cancel
              </button>
              <button
                className="btn btn-danger"
                onClick={confirmDeleteCard}
                disabled={deletingCard}
              >
                {deletingCard ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" />
                    Deleting...
                  </>
                ) : (
                  'Delete Card'
                )}
              </button>
            </div>
          </div>
        }
      />
    </>
  )
}

export default PaymentModal
