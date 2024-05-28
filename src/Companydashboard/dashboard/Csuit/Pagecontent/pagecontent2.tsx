import React, { useEffect, useState } from 'react'
import styles from '../../../../Companydashboard/dashboard/dashboard.module.scss'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import MultiSelect from '../../../../Components/customDropdown/MultiSelect'
import { Col } from 'react-bootstrap'

const intialValues = {
  select: [],
  inp3: '',
  inp4: '',
}

const PageContent2 = (props: any) => {
  const { data2, handleChange, selected } = props

  const options = data2?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({
      value: el.items.replaceAll(',', '').replaceAll(' ', '_'),
      label: el.items,
    }),
  )

  // const [selectedvalues, setSelectedvalues] = React.useState([])
  const [formData, setFormData] = useState(
    selected != '' ||
      Object.values(selected).every((x: any) => x != '' || x.length != 0)
      ? selected
      : intialValues,
  )

  // const handleInput = (type: string, val: never[]) => {
  //   console.log(type, val)
  //   setFormData({ ...formData, [type]: val })
  // }
  const handleInput = (type: string, val: string | never[]) => {
    let filteredValue = val
    if (typeof val === 'string') {
      filteredValue = val.replace(/[^0-9$.]/g, '') // Allow only numbers and dollar sign
    }
    setFormData({ ...formData, [type]: filteredValue })
  }

  useEffect(() => {
    handleChange(formData)
  }, [formData])

  return (
    <>
      <Formik
        initialValues={{}}
        // validationSchema={() => {
        //   // Default empty schema if none of the conditions match
        // }}
        onSubmit={(values, {}) => {
          // Add your form submission logic here
          console.log(values)

          // Proceed to the next step
        }}
      >
        <Form>
          <div className={`${styles['custom-dropdown']} `}>
            <h4 className={` fs-20 fw-semibold mt-5`}>
              Target Industry Sector
            </h4>
            <MultiSelect
              options={options}
              setSelectedvalues={(v: never[]) =>
                handleInput('select', v?.length > 0 ? v : '')
              }
              selectedvalues={formData['select']}
              isClearable={false}
              placeholder="Select Industry Sector"
            />
          </div>

          {/* <h4 className={`m-3 mt-4 fs-20 fw-semibold`}>
            Target Companies: Market Cap Range
          </h4>

          <div className="d-flex justify-content-around">
            <div className={`${styles['field-label-suit']} form-floating`}>
              <Field
                type="text"
                className="form-control"
                name="ticket_symbol"
                id="ticket_symbol"
                // autoComplete="off"
                placeholder=" $"
                value={formData['inp1']}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  handleInput('inp1', e.target.value)
                }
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
                type="text"
                className="form-control"
                name="company_name"
                id="company_name"
                // autoComplete="off"
                placeholder=" "
                value={formData['inp2']}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  handleInput('inp2', e.target.value)
                }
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
          </div> */}
          <h4
            className={`${styles['field-heading']} m-3 mt-4 fs-20 fw-semibold`}
          >
            Target Companies: Annual Revenue Range
          </h4>
          <div className="row justify-content-around mx-1">
            <Col xl={6}>
              <div
                className={`${styles['field-label-suit']} form-floating mb-2`}
              >
                <Field
                  type="text"
                  className="form-control"
                  name="ticket_symbol"
                  id="ticket_symbol"
                  autoComplete="off"
                  placeholder=" "
                  value={formData['inp3']}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    handleInput('inp3', e.target.value)
                  }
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
            </Col>
            <Col xl={6}>
              <div className={`${styles['field-label-suit']} form-floating`}>
                <Field
                  type="text"
                  className="form-control"
                  name="company_name"
                  id="company_name"
                  // autoComplete="off"
                  placeholder=" "
                  value={formData['inp4']}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    handleInput('inp4', e.target.value)
                  }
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
            </Col>
          </div>
        </Form>
      </Formik>
    </>
  )
}

export default PageContent2
