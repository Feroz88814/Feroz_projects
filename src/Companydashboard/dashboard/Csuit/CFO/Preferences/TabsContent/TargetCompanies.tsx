import React from 'react'
import styles from '../ModalContent/modal.module.scss'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import MultiSelect from '../../../../../../Companydashboard/customDropdown/MultiSelect'
function TargetCompanies(props: any) {
  const { data2 } = props

  const options = data2?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({ value: el.items, label: el.items }),
  )
  const [selectedvalues, setSelectedvalues] = React.useState([])

  return (
    <div>
      <Formik
        initialValues={{}}
        validationSchema={() => {}}
        onSubmit={(values, {}) => {
          console.log(values)
        }}
      >
        <Form>
          <div className={`${styles.targetCompanies}`}>
            <div className="m-3">
              <h4 className="fs-20 fw-semibold mt-5">Target Industry Sector</h4>
              <MultiSelect
                options={options}
                setSelectedvalues={setSelectedvalues}
                selectedvalues={selectedvalues}
                placeholder="I am looking for"
              />
            </div>

            <h4 className="m-3 mt-4 fs-20 fw-semibold">
              Target Companies: Market Cap Range
            </h4>

            <div className="d-flex justify-content-around">
              <div className="form-floating">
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

              <div className="form-floating">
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
            <h4 className="m-3 mt-4 fs-20 fw-semibold">
              Target Companies: Annual Revenue Range
            </h4>
            <div className="d-flex justify-content-around">
              <div className={` form-floating`}>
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

              <div className="form-floating">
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
          <div className="d-flex justify-content-end p-4 gap-4">
            <button className="act-btn act-border-pri-info px-5">Cancel</button>
            <button type="submit" className="act-btn act-btn-primary py-2">
              Save Changes
            </button>
          </div>
        </Form>
      </Formik>
    </div>
  )
}

export default TargetCompanies
