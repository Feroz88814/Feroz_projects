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
  const handleInput = (type: string, val: any | never[]) => {
    let filteredValue: any = val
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
        onSubmit={(values, {}) => {
          // Add your form submission logic here
          console.log(values)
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
                  onChange={(e: any) => {
                    const value = isNaN(e.target.value)
                      ? ''
                      : parseInt(e.target.value)
                    handleInput('inp3', value)
                  }}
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
                  onChange={(e: any) => {
                    const value = isNaN(e.target.value)
                      ? ''
                      : parseInt(e.target.value)
                    handleInput('inp4', value)
                  }}
                />
                <label htmlFor="company_name" className="form-label">
                  Max (in millions of dollars)
                </label>
              </div>
            </Col>
          </div>
        </Form>
      </Formik>
    </>
  )
}

export default PageContent2
