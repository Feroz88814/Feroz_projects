import React from 'react'
import styles from '../modal.module.scss'
import { ErrorMessage, Field, Form } from 'formik'

function TargetCompanies() {
  return (
    <div className={`${styles.targetCompanies} px-4 pt-4`}>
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
        </Form>
    </div>
  )
}

export default TargetCompanies