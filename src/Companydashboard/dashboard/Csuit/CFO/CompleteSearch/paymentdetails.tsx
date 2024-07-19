import React, { useState } from 'react'
import styles from '../../../../../Companydashboard/dashboard/dashboard.module.scss'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import * as Yup from 'yup'
import {
  currencyFormat,
  showToast,
} from '../../../../../Components/Common/Methods'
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

const PaymentDetails = ({ handleNextStep, loading, pricingAmt }: any) => {
  const [selectedOption, setSelectedOption] = React.useState<string | null>(
    'Credit/Debit Card',
  )

  const handleOptionClick = (option: string) => {
    setSelectedOption(option)
  }
  const [date, setDate] = useState('')

  const handleDateChange = (e: any) => {
    let inputDate = e.target.value
    // Remove any non-numeric characters
    inputDate = inputDate.replace(/\D/g, '')

    // Add slashes based on the length of the input
    if (inputDate.length > 2 && inputDate.length <= 5) {
      inputDate = inputDate.slice(0, 2) + '/' + inputDate.slice(2)
    }

    setDate(inputDate)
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
            .required('Card number is required')
            .test('card-match', 'Invalid Card number', function (value: any) {
              return value.toString().length === 16
            }),
          expire_date: Yup.string()
            .label('Expiry Date')
            .test('expiry-date', 'Invalid Expiry Date', function (value: any) {
              // console.log(value, 'value')
              // const date1 = date.replace(/\D/g, '')
              return value?.toString().length === 3
            }),
        })
      }}
      onSubmit={(values, {}) => {
        const exp = date.replace(/\D/g, '')
        const req = {
          ...values,
          paymentOption: selectedOption,
          expire_date: exp,
        }
        try {
          handleNextStep(req)
        } catch (error) {
          console.error('Error:', error) // Log any errors
          showToast('An error occurred') // Show generic error message
        }
      }}
    >
      {({ isValid, dirty, setFieldValue }) => (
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
            <div className={`${styles['field-label-card']}`}>
              <Field
                type="name_on_card"
                className="form-control"
                name="name_on_card"
                id="name_on_card"
                autoComplete="off"
                placeholder=" Name on card"
              />
              <ErrorMessage
                className="error"
                name="name_on_card"
                component="div"
              />
            </div>
            <div className={`${styles['field-label-main']}`}>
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
                  placeholder="MM/YY"
                  maxLength="5"
                  value={date}
                  //onChange={handleDateChange}
                  onChange={(e: any) => {
                    const date1 = date.replace(/\D/g, '')
                    setFieldValue('expire_date', date1)
                    handleDateChange(e)
                  }}
                />
                <ErrorMessage
                  className="error"
                  name="expire_date"
                  component="div"
                />
              </div>
            </div>
            <div className="p-5 fs-18 text-center">
              {pricingAmt &&
                `You agreed to pay of ${currencyFormat(pricingAmt)} `}
            </div>
          </div>
          <div className={`d-flex justify-content-center mt-4`}>
            <button
              type="submit"
              className={`${styles.act_stepNext} act-btn act-btn-primary fs-16 mt-0`}
              disabled={!dirty || !isValid || loading} // Disable button when loading
            >
              {loading ? 'Loading...' : 'Save & Next'}
            </button>
          </div>
        </Form>
      )}
    </Formik>
  )
}

export default PaymentDetails
