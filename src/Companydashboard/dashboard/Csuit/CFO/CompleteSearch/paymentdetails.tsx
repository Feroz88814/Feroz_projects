import React from 'react'
import styles from '../../../../../Companydashboard/dashboard/dashboard.module.scss'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import * as Yup from 'yup'
import { showToast } from '../../../../../Components/Common/Methods'
interface PaymentOptions {
  id: any
  value: string
  label: string
}

const PaymentOption: PaymentOptions[] = [
  { id: 1, value: 'Credit/Debit Card', label: 'Credit/Debit Card' },
  // { id: 2, value: 'Paypal', label: 'Paypal' },
  // { id: 3, value: 'Stripe', label: 'Stripe' },
]

const PaymentDetails = ({ handleNextStep }: any) => {
  const [selectedOption, setSelectedOption] = React.useState<string | null>(
    'Credit/Debit Card',
  )
  const [isLoading, setIsLoading] = React.useState(false)
  const handleOptionClick = (option: string) => {
    setSelectedOption(option)
  }
  return (
    <Formik
      initialValues={{
        paymentOption: '',
        name_on_card: '',
        card_number: '',
        expire_date: '',
      }}
      validationSchema={() => {
        return Yup.object().shape({
          name_on_card: Yup.string().required('Name on card is required'),
          card_number: Yup.number()
            .label('Card number')
            .typeError('Card number must be a numbers')
            .required('Card number is required'),
          // .test('card-match', 'Invalid Card number', function (value: any) {
          //   return value.toString().length === 16
          // }),
          expire_date: Yup.number()
            .label('Expiry Date')
            .required('Expiry Date'),
          // .test('expiry-date', 'Invalid Expiry Date', function (value: any) {
          //   console.log(value.toString().length)
          //   return value.toString().length === 4
          // }),
        })
      }}
      onSubmit={(values, {}) => {
        try {
          setIsLoading(true) // Start loading
          handleNextStep(values)
        } catch (error) {
          console.error('Error:', error) // Log any errors
          showToast('An error occurred') // Show generic error message
        }
      }}
    >
      {({ isValid, dirty }) => (
        <Form>
          <div className="container">
            <div className={`${styles['custom-dropdown']}`}>
              <h4 className="fs-20 fw-semibold mt-5">Payment methods</h4>
            </div>
            <div className="wrapper d-grid gap-3 mt-4">
              {PaymentOption.map((option) => (
                <label key={option.value}>
                  <input
                    type="radio"
                    name="paymentOption"
                    className={`${styles['act_radio_group']}`}
                    id={option.id}
                    value={option.value}
                    defaultChecked={selectedOption === option.value}
                    checked={selectedOption === option.value}
                    onChange={() => handleOptionClick(option.value)}
                  />
                  <span className="mx-3 fs-18 fw-medium">{option.label}</span>
                </label>
              ))}
            </div>
            <div className={`${styles['custom-dropdown']}`}>
              <h4 className="fs-20 fw-semibold mt-5">Card Details</h4>
            </div>
            <div>
              <Field
                type="name_on_card"
                className="form-control"
                name="name_on_card"
                id="name_on_card"
                autoComplete="off"
                placeholder=" Name on card"
              />
              {/* <label htmlFor="name_on_card" className="form-label px-0">
                Name on card
              </label> */}
              <ErrorMessage
                className="error"
                name="name_on_card"
                component="div"
              />
            </div>
            <div className="d-flex justify-content-between mt-3">
              <div className={`${styles['field-label-suit']}`}>
                <Field
                  type="card_number"
                  className="form-control"
                  name="card_number"
                  id="card_number"
                  autoComplete="off"
                  placeholder="Card Number"
                  maxLength="16"
                />
                {/* <label htmlFor="card_number" className="form-label">
                  Card Number
                </label> */}
                <ErrorMessage
                  className="error"
                  name="card_number"
                  component="div"
                />
              </div>
              <div className={`${styles['field-label-expire']} ml-2`}>
                <Field
                  type="expire_date"
                  className="form-control"
                  name="expire_date"
                  id="expire_date"
                  label="Expiry Date"
                  autoComplete="off"
                  placeholder="MMYY"
                  maxLength="4"
                />
                {/* <label htmlFor="expire_date" className="form-label px-0">
                  Expiry Date
                </label> */}
                <ErrorMessage
                  className="error"
                  name="expire_date"
                  component="div"
                />
              </div>
              {/* <div className={`${styles['field-label-cvv']} form-floating`}>
                <Field
                  type="cvv"
                  className="form-control"
                  name="cvv"
                  id="cvv"
                  autoComplete="off"
                  placeholder=" "
                />
                <label htmlFor="cvv" className="form-label px-0">
                  CVV
                </label>
                <ErrorMessage className="error" name="cvv" component="div" />
              </div> */}
            </div>
          </div>
          <div className={`d-flex justify-content-center mt-4`}>
            <button
              type="submit"
              className={`${styles.act_stepNext} act-btn act-btn-primary fs-16 mt-0`}
              disabled={!dirty || !isValid || isLoading} // Disable button when loading
            >
              {isLoading ? 'Loading...' : 'Save & Next'}
            </button>
          </div>
        </Form>
      )}
    </Formik>
  )
}

export default PaymentDetails
