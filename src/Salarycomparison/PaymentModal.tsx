import React, { useState } from 'react'
import styles from '../Salarycomparison/Common/PaymentModal.module.scss'
import { CommonContext } from '../Components/Common/GlobalContext'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'

interface PaymentModalProps {
  isOpen: boolean
  closeModal: () => void
  onConfirm: (values: any) => void
}

const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  closeModal,
  onConfirm,
}) => {
  if (!isOpen) return null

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

  return (
    <div className={styles.overlay}>
      <div className={styles.drawer}>
        {/* Header */}
        <div className={`${styles.header} border-bottom p-3`}>
          <h2>Payment Details</h2>
          <button onClick={closeModal} className={styles.closeBtn}>
            ✕
          </button>
        </div>

        <div className={styles.contentWrapper}>
          <div className={styles.body}>
            <Formik
              initialValues={{
                cardName: '',
                cardNumber: '',
                expiry: '',
                cvc: '',
                saveCard: false,
              }}
              validationSchema={PaymentSchema}
              onSubmit={(values) => {
                onConfirm(values)
              }}
            >
              {({ values }) => (
                <Form>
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
                          <span>Visa **** 8243</span>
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
                    <div className={`${styles.cardForm} mt-3 myaccount_form `}>
                      <div className="form-floating mb-3">
                        <Field
                          type="text"
                          name="cardName"
                          id="cardName"
                          className="form-control act-border-gray fs-20"
                          placeholder=" "
                        />
                        <label htmlFor="cardName">Name on card*</label>
                        <ErrorMessage
                          name="cardName"
                          component="div"
                          className="text-danger small"
                        />
                      </div>

                      <div className="form-floating mb-3">
                        <Field
                          type="text"
                          name="cardNumber"
                          id="cardNumber"
                          className="form-control act-border-gray fs-20"
                          placeholder=" "
                        />
                        <label htmlFor="cardNumber">Card Number</label>
                        <ErrorMessage
                          name="cardNumber"
                          component="div"
                          className="text-danger small"
                        />
                      </div>

                      <div className="d-flex gap-3">
                        <div className="form-floating mb-3 flex-fill">
                          <Field
                            type="text"
                            name="expiry"
                            id="expiry"
                            className="form-control act-border-gray fs-20"
                            placeholder=" "
                          />
                          <label htmlFor="expiry">Expiry Date</label>
                          <ErrorMessage
                            name="expiry"
                            component="div"
                            className="text-danger small"
                          />
                        </div>

                        <div className="form-floating mb-3 flex-fill">
                          <Field
                            type="text"
                            name="cvc"
                            id="cvc"
                            className="form-control act-border-gray fs-20"
                            placeholder=" "
                          />
                          <label htmlFor="cvc">CVC</label>
                          <ErrorMessage
                            name="cvc"
                            component="div"
                            className="text-danger small"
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
              )}
            </Formik>
          </div>
        </div>

        {/* Footer */}
        <div className={styles.footer}>
          <button type="submit" className={styles.payBtn}>
            Make Payment →
          </button>
        </div>
      </div>
    </div>
  )
}

export default PaymentModal