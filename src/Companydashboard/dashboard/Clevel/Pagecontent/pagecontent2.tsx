import React from 'react'

import styles from '../../../../Companydashboard/dashboard/dashboard.module.scss'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import MultiSelect from '../../../../Companydashboard/customDropdown/MultiSelect'
const PageContent2 = (props: any) => {
  const { data2 } = props

  const options = data2?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({ value: el.items, label: el.items }),
  )

  return (
    <>
      <Formik
        initialValues={{}}
        validationSchema={() => {
          // Default empty schema if none of the conditions match
        }}
        onSubmit={(values, {}) => {
          // Add your form submission logic here
          console.log(values)

          // Proceed to the next step
        }}
      >
        <Form>
          <div className={`${styles['custom-dropdown']} `}>
            <h5>Target Industry Sector</h5>
            <MultiSelect options={options} />
          </div>
          <div className={styles['fields-content']}>
            <h4 className={styles['field-heading']}>
              Target Companies: Market Cap Range
            </h4>
            <div className={`${styles['field-container-csuit']} `}>
              <div className={`${styles['field-label-suit']} form-floating`}>
                <Field
                  type="ticket_symbol"
                  className="form-control"
                  name="ticket_symbol"
                  id="ticket_symbol"
                  autoComplete="off"
                  placeholder=" "
                />
                <label htmlFor="ticket_symbol" className="form-label">
                  Min (in millions of dollars)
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
                <label htmlFor="company_name" className="form-label">
                  Max (in millions of dollars)
                </label>
                <ErrorMessage
                  className="error"
                  name="company_name"
                  component="div"
                />
              </div>
            </div>
            <h4 className={styles['field-heading']}>
              Target Companies: Annual Revenue Range
            </h4>
            <div className={`${styles['field-container-csuit']} `}>
              <div className={`${styles['field-label-suit']} form-floating`}>
                <Field
                  type="ticket_symbol"
                  className="form-control"
                  name="ticket_symbol"
                  id="ticket_symbol"
                  autoComplete="off"
                  placeholder=" "
                />
                <label htmlFor="ticket_symbol" className="form-label">
                  Min (in millions of dollars)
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
                <label htmlFor="company_name" className="form-label">
                  Max (in millions of dollars)
                </label>
                <ErrorMessage
                  className="error"
                  name="company_name"
                  component="div"
                />
              </div>
            </div>
          </div>
        </Form>
      </Formik>
    </>
  )
}

export default PageContent2
