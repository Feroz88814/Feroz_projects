import React from 'react'
import styles from '../../../../../Companydashboard/dashboard/dashboard.module.scss'
import { ErrorMessage, Field, Form, Formik } from 'formik'

function SalaryPage() {
  return (
    <Formik
      initialValues={{}}
      validationSchema={() => {
        // Default empty schema if none of the conditions match
      }}
      onSubmit={(values, {}) => {
        // Add your form submission logic here
        console.log(values)
      }}
    >
      <Form>
        <div
          className={`${styles['field-container-csuit']} d-flex justify-content-center align-items-center`}
        >
          <div className={`${styles['field-label-suit']} form-floating me-4`}>
            <label htmlFor="ticket_symbol" className="form-label">
              Annual Base Salary
            </label>
            <ErrorMessage
              className="error"
              name="ticket_symbol"
              component="div"
            />
          </div>

          <div className={`${styles['field-label-suit']} form-floating`}>
            <Field
              type="company_name"
              className="form-control"
              name="company_name"
              id="company_name"
              autoComplete="off"
              placeholder=" "
            />

            <ErrorMessage
              className="error"
              name="company_name"
              component="div"
            />
          </div>
        </div>

        <div
          className={`${styles['field-container-csuit']} d-flex justify-content-center align-items-center`}
        >
          <div className={`${styles['field-label-suit']} form-floating me-4`}>
            <label htmlFor="ticket_symbol" className="form-label">
              Annual Cash Bonus
            </label>
            <ErrorMessage
              className="error"
              name="ticket_symbol"
              component="div"
            />
          </div>

          <div className={`${styles['field-label-suit']} form-floating`}>
            <Field
              type="company_name"
              className="form-control"
              name="company_name"
              id="company_name"
              autoComplete="off"
              placeholder=" "
            />
            {/* <label htmlFor="company_name" className="form-label">
              Max (in millions of dollars)
            </label> */}
            <ErrorMessage
              className="error"
              name="company_name"
              component="div"
            />
          </div>
        </div>
        <div
          className={`${styles['field-container-csuit']} d-flex justify-content-center align-items-center`}
        >
          <div className={`${styles['field-label-suit']} form-floating me-4`}>
            <label htmlFor="ticket_symbol" className="form-label">
              Annual Stock Grant Value
            </label>
            <ErrorMessage
              className="error"
              name="ticket_symbol"
              component="div"
            />
          </div>

          <div className={`${styles['field-label-suit']} form-floating`}>
            <Field
              type="company_name"
              className="form-control"
              name="company_name"
              id="company_name"
              autoComplete="off"
              placeholder=" "
            />
            {/* <label htmlFor="company_name" className="form-label">
              Max (in millions of dollars)
            </label> */}
            <ErrorMessage
              className="error"
              name="company_name"
              component="div"
            />
          </div>
        </div>
        <div
          className={`${styles['field-container-csuit']} d-flex justify-content-center align-items-center`}
        >
          <div className={`${styles['field-label-suit']} form-floating me-4`}>
            <label htmlFor="ticket_symbol" className="form-label">
              Stock Option Units
            </label>
            <ErrorMessage
              className="error"
              name="ticket_symbol"
              component="div"
            />
          </div>

          <div className={`${styles['field-label-suit']} form-floating`}>
            <Field
              type="company_name"
              className="form-control"
              name="company_name"
              id="company_name"
              autoComplete="off"
              placeholder=" "
            />
            {/* <label htmlFor="company_name" className="form-label">
              Max (in millions of dollars)
            </label> */}
            <ErrorMessage
              className="error"
              name="company_name"
              component="div"
            />
          </div>
        </div>
      </Form>
    </Formik>
  )
}

export default SalaryPage
