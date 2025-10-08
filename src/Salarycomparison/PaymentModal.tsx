import React, { useState } from 'react'
import styles from '../Salarycomparison/Common/PaymentModal.module.scss'
import { CommonContext } from '../Components/Common/GlobalContext'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import Image from 'next/image'
import Visa from '../../public/images/SalaryComparison/visa.png'
import paymentSuccess from '../../public/images/SalaryComparison/payment.png'
import Loader from '../../public/images/SalaryComparison/loader.gif'

interface PaymentModalProps {
  isOpen: boolean
  closeModal: () => void
  onConfirm: (values: any) => void
  paymentStatus: 'idle' | 'processing' | 'success'
}

const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  closeModal,
  onConfirm,
  paymentStatus,
}) => {
  const { userLoggedIn } = React.useContext(CommonContext)
  const [selectedMethod, setSelectedMethod] = useState<'saved' | 'card'>(
    userLoggedIn ? 'saved' : 'card',
  )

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

  const initialValues = {
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvc: '',
    saveCard: false,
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
          {paymentStatus === 'processing' || paymentStatus === 'success' ? (
            <div className={styles.processingContainer}>
              {paymentStatus === 'success' ? (
                // Success State with Image
                <div className="d-grid gap-3">
                  <div>
                    <Image
                      src={paymentSuccess}
                      alt="Payment Successful"
                      width={80}
                      height={80}
                      className={styles.successIcon}
                    />
                  </div>
                  <div className="pt-3">
                    <h3 className={styles.successTitle}>Payment Successful!</h3>
                    <p className={styles.successMessage}>
                      Your payment has been processed successfully.
                      <br />
                      Redirecting to dashboard...
                    </p>
                  </div>
                </div>
              ) : (
                // Processing State with Loader GIF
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
                  </div>
                </div>
              )}
            </div>
          ) : (
            // Payment Form
            <div className={styles.body}>
              <Formik
                initialValues={initialValues}
                validationSchema={PaymentSchema}
                onSubmit={(values) => {
                  console.log('Form submitted with values:', values)
                  onConfirm(values)
                }}
                validateOnChange={true}
                validateOnBlur={true}
              >
                {({
                  handleSubmit,
                  isValid,
                  dirty,
                  errors,
                  touched,
                  values,
                }) => (
                  <>
                    <Form onSubmit={handleSubmit} id="payment-form">
                      {userLoggedIn && (
                        <>
                          <div className={styles.section}>
                            <h4>Saved details</h4>
                            <label
                              className={`${styles.option} comparisonHeading w-100`}
                            >
                              <input
                                type="radio"
                                name="paymentMethod"
                                checked={selectedMethod === 'saved'}
                                onChange={() => setSelectedMethod('saved')}
                              />
                              <span>
                                <Image
                                  height={25}
                                  width={55}
                                  src={Visa}
                                  alt="Visa"
                                />
                                &nbsp; Visa **** 8243
                              </span>
                            </label>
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
                            onChange={() => setSelectedMethod('card')}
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
                              />
                              <label htmlFor="expiry">Expiry Date</label>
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
                              />
                              <label htmlFor="cvc">CVC</label>
                              <ErrorMessage
                                name="cvc"
                                component="div"
                                className="text-danger small mt-1"
                              />
                            </div>
                          </div>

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
                  </>
                )}
              </Formik>
            </div>
          )}
        </div>
        {paymentStatus === 'idle' && (
          <div className={styles.footer}>
            <button
              type="button"
              className={styles.payBtn}
              onClick={() => {
                console.log('Make Payment button clicked')

                if (selectedMethod === 'saved') {
                  // Use saved payment method
                  console.log('Using saved payment method')
                  onConfirm({ method: 'saved' })
                } else {
                  // Trigger form submission for card payment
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