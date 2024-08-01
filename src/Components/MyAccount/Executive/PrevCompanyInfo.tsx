import React from 'react'
import { Form, ErrorMessage, FieldArray, Formik } from 'formik'
import * as Yup from 'yup'
import { Accordion, Form as BForm } from 'react-bootstrap'
import { CustomDropdown } from '../../customDropdown'
import { prevCompanyDetails } from '../../../pages/api/dashboard'
import { showToast } from '../../Common/Methods'
import Styles from '../Myaccount.module.scss'

const DynamicForm = ({
  styles,
  data,
  options,
  locationData,
  setLoading,
  setCurStatusChanged,
}: any) => {
  const [prevValues, setPrevValues] = React.useState({
    prevCompanies: [
      {
        start_date: '',
        end_date: '',
      },
    ],
  })
  const initialValues: any = {
    prevCompanies: [
      {
        company_name: '',
        role: '',
        start_date: '',
        end_date: '',
        location: '',
        industry: '',
      },
    ],
  }

  // const validationSchema = Yup.object({
  //   prevCompanies: Yup.array().of(
  //     Yup.object({
  //       company_name: Yup.string().required('Enter your company name'),
  //       role: Yup.string().required('Enter your role'),
  //       start_date: Yup.date().required('Enter the start date'),
  //       end_date: Yup.date().required('Enter the end date'),
  //       location: Yup.string().required('Enter your location'),
  //       industry: Yup.string().required('Enter your industry'),
  //     }),
  //   ),
  // })
  const validationSchema = Yup.object({
    prevCompanies: Yup.array().of(
      Yup.object({
        company_name: Yup.string().required('Enter your company name'),
        role: Yup.string().required('Enter your role'),
        start_date: Yup.string()
          .required('Enter the start date')
          .matches(
            /^(0[1-9]|1[0-2])\/(0[1-9]|[12][0-9]|3[01])\/\d{4}$/,
            'Invalid Start Date',
          )
          .test(
            'not-too-old',
            'Start date must be within the last 50 years',
            function (value) {
              if (!value) return true // skip validation if date is not set

              const today = new Date()
              const fiftyYearsAgo = new Date(
                today.getFullYear() - 50,
                today.getMonth(),
                today.getDate(),
              )
              const startDate = new Date(value.split('/').reverse().join('/'))

              return startDate >= fiftyYearsAgo
            },
          )
          .test(
            'not-too-recent',
            //'Start date must not be more than 5 years in the future',
            'Start date must not be a future date',

            function (value) {
              if (!value) return true // skip validation if date is not set

              const today = new Date()
              const tenYearsFromNow = new Date(
                today.getFullYear() + 1,
                today.getMonth(),
                today.getDate(),
              )
              const startDate = new Date(value.split('/').reverse().join('/'))

              return startDate <= tenYearsFromNow
            },
          ),
        end_date: Yup.string()
          .required('Enter the end date')
          .matches(
            /^(0[1-9]|1[0-2])\/(0[1-9]|[12][0-9]|3[01])\/\d{4}$/,
            'Invalid End Date',
          )
          .test(
            'is-after-start_date',
            'End date must be after start date',
            function (value) {
              const { start_date } = this.parent
              if (!start_date || !value) return true // skip validation if either date is not set

              const startDate = new Date(
                start_date.split('/').reverse().join('/'),
              )
              const endDate = new Date(value.split('/').reverse().join('/'))
              return endDate > startDate
            },
          )
          .test(
            'not-too-recent',
            //'Start date must not be more than 5 years in the future',
            'End date should not be more than 50 years from start date',

            function (value) {
              if (!value) return true // skip validation if date is not set

              const today = new Date()
              const tenYearsFromNow = new Date(
                today.getFullYear() + 50,
                today.getMonth(),
                today.getDate(),
              )
              const startDate = new Date(value.split('/').reverse().join('/'))

              return startDate <= tenYearsFromNow
            },
          ),
        location: Yup.string().required('Enter your location'),
        industry: Yup.string().required('Enter your industry'),
      }),
    ),
  })

  const onSubmit = (values: any, { resetForm }: any) => {
    setLoading(true)
    prevCompanyDetails(values.prevCompanies)
      .then((res) => {
        showToast(res.data.message, 'success')
        setCurStatusChanged((prev: any) => !prev)
        resetForm()
      })
      .catch((err) => showToast(err.message))
      .finally(() => setLoading(false))
  }
  // const CustomDatePickerInput = (props: any) => (
  //   <FloatingLabel label={props.label} className={styles.float_label}>
  //     <BForm.Control {...props} placeholder="Enter your input" />
  //   </FloatingLabel>
  // )

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      {({ values, submitForm, setFieldValue }) => (
        <div>
          <Form>
            <FieldArray name="prevCompanies">
              {({ push, remove }) => (
                <>
                  {values.prevCompanies.map((_: any, index: any) => (
                    <Accordion
                      // defaultActiveKey={index + 'key'}
                      key={index}
                      className={`${styles.previous} mt-3`}
                    >
                      <Accordion.Item eventKey={index + 'key'}>
                        <Accordion.Header>
                          {values.prevCompanies[index].company_name ||
                            'Company Info'}{' '}
                        </Accordion.Header>
                        <Accordion.Body>
                          <div className="myaccount_form row">
                            <div
                              className={`form-floating form-group customStyle col-md-6`}
                            >
                              <CustomDropdown
                                placeholder="Role"
                                className={`${styles.dropdownstyle} ${Styles.react_drop_down_css}`}
                                labelShow
                                values={data?.options?.roles?.filter(
                                  (role: any) =>
                                    role.value ===
                                    values.prevCompanies[index].role,
                                )}
                                onChange={(selected: any) =>
                                  setFieldValue(
                                    `prevCompanies[${index}].role`,
                                    selected[0]?.value,
                                  )
                                }
                                options={data?.options?.roles}
                              />
                              <ErrorMessage
                                name={`prevCompanies[${index}].role`}
                                component="div"
                                className="error"
                              />
                            </div>

                            <div
                              className={`form-floating form-group customStyle col-md-6`}
                            >
                              <CustomDropdown
                                placeholder="Company"
                                className={`${styles.dropdownstyle} ${Styles.react_drop_down_css}`}
                                labelShow
                                values={options?.filter(
                                  (role: any) =>
                                    role.value ===
                                    values.prevCompanies[index].company_name,
                                )}
                                onChange={(selected: any) =>
                                  setFieldValue(
                                    `prevCompanies[${index}].company_name`,
                                    selected[0]?.value,
                                  )
                                }
                                options={options}
                              />
                              <ErrorMessage
                                name={`prevCompanies[${index}].company_name`}
                                component="div"
                                className="error"
                              />
                            </div>

                            {/* <div
                              className={`form-floating form-group customStyle col-md-6`}
                            >
                              <DatePicker
                                selectsStart
                                selected={
                                  values.prevCompanies[index].start_date
                                }
                                startDate={
                                  values.prevCompanies[index].start_date
                                }
                                endDate={values.prevCompanies[index].end_date}
                                onChange={(d) => {
                                  const end =
                                    values.prevCompanies[index].end_date
                                  if (d && end) {
                                    if (d > new Date(end)) {
                                      setFieldValue(
                                        `prevCompanies[${index}].end_date`,
                                        null,
                                      )
                                    }
                                  }
                                  setFieldValue(
                                    `prevCompanies[${index}].start_date`,
                                    sortDate(d),
                                  )
                                }}
                                customInput={
                                  <CustomDatePickerInput label="Start Date" />
                                }
                              />
                              <ErrorMessage
                                name={`prevCompanies[${index}].start_date`}
                                component="div"
                                className="error"
                              />
                            </div> */}
                            <div className={`form-group customStyle col-md-6`}>
                              <label>Start Date</label>
                              <BForm.Control
                                type="text"
                                pattern="[0-9]*"
                                placeholder="MM/DD/YYYY"
                                value={values.prevCompanies[index].start_date}
                                onChange={(e) => {
                                  let input = e.target.value
                                  const prevInput =
                                    prevValues.prevCompanies[index]
                                      ?.start_date || ''

                                  if (input.length < prevInput.length) {
                                    if (prevInput.slice(1) === '/') {
                                      input = input.slice(0, 1)
                                    }
                                  } else {
                                    input = input.replace(/\D/g, '').slice(0, 8)
                                    if (input.length >= 2) {
                                      input = `${input.slice(
                                        0,
                                        2,
                                      )}/${input.slice(2)}`
                                    }
                                    if (input.length >= 5) {
                                      input = `${input.slice(
                                        0,
                                        5,
                                      )}/${input.slice(5)}`
                                    }
                                  }

                                  setFieldValue(
                                    `prevCompanies[${index}].start_date`,
                                    input,
                                  )
                                  setPrevValues((prev) => {
                                    const updatedValues = [
                                      ...prev.prevCompanies,
                                    ]
                                    updatedValues[index] = {
                                      ...updatedValues[index],
                                      start_date: input,
                                    }
                                    return { prevCompanies: updatedValues }
                                  })
                                }}
                                onBlur={(e) => {
                                  const value = e.target.value
                                  if (value.length === 7) {
                                    setFieldValue(
                                      `prevCompanies[${index}].start_date`,
                                      value.replace(
                                        /(\d{2})\/(\d{2})\/(\d{2})$/,
                                        '$1/$2/20$3',
                                      ),
                                    )
                                  }
                                }}
                              />
                              <ErrorMessage
                                name={`prevCompanies[${index}].start_date`}
                                component="div"
                                className="error"
                              />
                            </div>

                            <div
                              className={`form-group customStyle col-md-6 ${Styles.form_mb_css}`}
                            >
                              <label>End Date</label>
                              <BForm.Control
                                type="text"
                                pattern="[0-9]*"
                                placeholder="MM/DD/YYYY"
                                value={values.prevCompanies[index].end_date}
                                onChange={(e) => {
                                  let input = e.target.value
                                  const prevInput =
                                    prevValues.prevCompanies[index]?.end_date ||
                                    ''

                                  if (input.length < prevInput.length) {
                                    if (prevInput.slice(1) === '/') {
                                      input = input.slice(0, 1)
                                    }
                                  } else {
                                    input = input.replace(/\D/g, '').slice(0, 8)
                                    if (input.length >= 2) {
                                      input = `${input.slice(
                                        0,
                                        2,
                                      )}/${input.slice(2)}`
                                    }
                                    if (input.length >= 5) {
                                      input = `${input.slice(
                                        0,
                                        5,
                                      )}/${input.slice(5)}`
                                    }
                                  }

                                  setFieldValue(
                                    `prevCompanies[${index}].end_date`,
                                    input,
                                  )
                                  setPrevValues((prev) => {
                                    const updatedValues = [
                                      ...prev.prevCompanies,
                                    ]
                                    updatedValues[index] = {
                                      ...updatedValues[index],
                                      end_date: input,
                                    }
                                    return { prevCompanies: updatedValues }
                                  })
                                }}
                                onBlur={(e) => {
                                  const value = e.target.value
                                  if (value.length === 7) {
                                    setFieldValue(
                                      `prevCompanies[${index}].end_date`,
                                      value.replace(
                                        /(\d{2})\/(\d{2})\/(\d{2})$/,
                                        '$1/$2/20$3',
                                      ),
                                    )
                                  }
                                }}
                              />
                              <ErrorMessage
                                name={`prevCompanies[${index}].end_date`}
                                component="div"
                                className="error"
                              />
                            </div>
                            {/* <div
                              className={`form-floating form-group customStyle col-md-6`}
                            >
                              <DatePicker
                                selectsEnd
                                selected={values.prevCompanies[index].end_date}
                                startDate={
                                  values.prevCompanies[index].start_date
                                }
                                minDate={values.prevCompanies[index].start_date}
                                endDate={values.prevCompanies[index].end_date}
                                onChange={(d) =>
                                  setFieldValue(
                                    `prevCompanies[${index}].end_date`,
                                    sortDate(d),
                                  )
                                }
                                customInput={
                                  <CustomDatePickerInput label="End Date" />
                                }
                              />
                              <ErrorMessage
                                name={`prevCompanies[${index}].end_date`}
                                component="div"
                                className="error"
                              />
                            </div> */}

                            <div
                              className={`form-floating form-group customStyle col-md-6 ${Styles.form_mb_css}`}
                            >
                              <CustomDropdown
                                placeholder="Location"
                                className={`${styles.dropdownstyle} ${Styles.react_drop_down_css}`}
                                labelShow
                                values={locationData
                                  ?.map((location: any) => ({
                                    label: location.state,
                                    value: location.state,
                                  }))
                                  ?.filter(
                                    (st: any) =>
                                      st.label ===
                                      values.prevCompanies[index].location,
                                  )}
                                options={
                                  locationData &&
                                  locationData.map((location: any) => ({
                                    label: location.state,
                                    value: location.state,
                                  }))
                                }
                                onChange={(selected: any) =>
                                  setFieldValue(
                                    `prevCompanies[${index}].location`,
                                    selected[0]?.value,
                                  )
                                }
                              />
                              <ErrorMessage
                                name={`prevCompanies[${index}].location`}
                                component="div"
                                className="error"
                              />
                            </div>

                            <div
                              className={`form-floating form-group customStyle col-md-6`}
                            >
                              <CustomDropdown
                                placeholder="Industry"
                                className={`${styles.dropdownstyle} ${Styles.react_drop_down_css}`}
                                labelShow
                                values={data?.options?.industry?.filter(
                                  (ind: any) =>
                                    ind.value ===
                                    values.prevCompanies[index].industry,
                                )}
                                onChange={(selected: any) =>
                                  setFieldValue(
                                    `prevCompanies[${index}].industry`,
                                    selected[0]?.value,
                                  )
                                }
                                options={data?.options?.industry}
                              />
                              <ErrorMessage
                                name={`prevCompanies[${index}].industry`}
                                component="div"
                                className="error"
                              />
                            </div>
                            <div>
                              {values.prevCompanies.length - 1 === index && (
                                <button
                                  onClick={submitForm}
                                  type="reset"
                                  className="act-btn act-btn-primary px-5 fs-16 me-3"
                                >
                                  Save
                                </button>
                              )}
                              <button
                                onClick={() => remove(index)}
                                type="reset"
                                className={`act-btn px-5 fs-16 act-border-pri-info ${Styles.button_btn_css}`}
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        </Accordion.Body>
                      </Accordion.Item>
                    </Accordion>
                  ))}
                  <button
                    type="button"
                    className="act-btn px-4 fs-14 act-border-pri-info mt-3"
                    onClick={() =>
                      push({
                        company_name: '',
                        role: '',
                        start_date: '',
                        end_date: '',
                        location: '',
                        industry: '',
                      })
                    }
                  >
                    Add Company
                  </button>
                </>
              )}
            </FieldArray>
          </Form>
        </div>
      )}
    </Formik>
  )
}

export default DynamicForm
