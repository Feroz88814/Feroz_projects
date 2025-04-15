import React, { useState } from 'react'
import { Form, ErrorMessage, FieldArray, Formik } from 'formik'
import * as Yup from 'yup'
import { Accordion, Form as BForm } from 'react-bootstrap'
import { CustomDropdown } from '../../customDropdown'
import { prevCompanyDetails } from '../../../pages/api/dashboard'
import { showToast } from '../../Common/Methods'
import Styles from '../Myaccount.module.scss'
import { searchAddData } from '../../../pages/api/companiesLite'

const DynamicForm = ({
  styles,
  data,
  options,
  locationData,
  setSearchtext,
  setLoading,
  setCurStatusChanged,
  isCompanyLoading,
}: any) => {
  const [prevValues, setPrevValues] = React.useState({
    prevCompanies: [
      {
        start_date: '',
        end_date: '',
      },
    ],
  })
  const [companyOptions, setCompanyOptions] = useState(options || [])
  const [searchMap, setSearchMap] = useState<Record<number, string>>({})
  const [addedCompanies, setAddedCompanies] = useState<Record<number, boolean>>(
    {},
  )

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
  const getSelectedCompanyValue = (companyName: string, options: any[]) => {
    if (!companyName) return []

    const matchedOption = options.find((item) => item.value === companyName)

    return matchedOption
      ? [matchedOption]
      : [{ label: companyName, value: companyName }]
  }

  const getNoDataLabel = (index: number, loading: boolean, searchMap: any) => {
    if (loading) return 'Please wait...'
    const searchLength = searchMap[index]?.length ?? 0
    if (searchLength <= 2) return 'Type to search Companies'
    return 'No Company Found? you can add it'
  }

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      {({ values, submitForm, setFieldValue }) => {
        const companyNotInOptions = (index: number) => {
          let search = searchMap[index]?.trim().toLowerCase()

          if (!search && values.prevCompanies[index]?.company_name) {
            search = values.prevCompanies[index].company_name
              .trim()
              .toLowerCase()
          }

          if (!search || search.length < 3) return false

          const isMatched = options.some(
            (item: any) => item.label?.toLowerCase().includes(search),
          )

          return !isMatched
        }

        // const addCompany = (index: number) => {
        //   const currentSearch = searchMap[index]
        //   if (!currentSearch) return

        //   const newCompany = { label: currentSearch, value: currentSearch }
        //   searchAddData({ name: currentSearch })
        //     .then((res) => {
        //       showToast(res.data.message, 'success')
        //       setCompanyOptions((prev: any) => [...prev, newCompany])
        //       setFieldValue(
        //         `prevCompanies[${index}].company_name`,
        //         currentSearch,
        //       )
        //       setAddedCompanies((prev) => ({ ...prev, [index]: true }))
        //     })
        //     .catch((err) => showToast(err.message))
        // }
        const addCompany = (index: number) => {
          const currentSearch = searchMap[index]
          if (!currentSearch) return

          const newCompany = { label: currentSearch, value: currentSearch }

          setFieldValue(`prevCompanies[${index}].company_name`, currentSearch)
          setCompanyOptions((prev: any) => [...prev, newCompany])
          searchAddData({ name: currentSearch })
            .then((res) => {
              showToast(res.data.message, 'success')
              setAddedCompanies((prev) => ({ ...prev, [index]: true }))
            })
            .catch((err) => {
              showToast(err.message)
              setCompanyOptions((prev: any) =>
                prev.filter((opt: any) => opt.value !== currentSearch),
              )
              setFieldValue(`prevCompanies[${index}].company_name`, '')
            })
        }

        return (
          <div>
            <Form>
              <FieldArray name="prevCompanies">
                {({ push, remove }) => (
                  <>
                    {values.prevCompanies.map((_: any, index: any) => (
                      <Accordion
                        key={index}
                        className={`${styles.previous} mt-3`}
                      >
                        <Accordion.Item eventKey={index + 'key'}>
                          <Accordion.Header>
                            {values.prevCompanies[index].company_name ||
                              'Company Info'}
                          </Accordion.Header>
                          <Accordion.Body>
                            <div className="myaccount_form row">
                              {/* Role Dropdown */}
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

                              {/* Company Dropdown */}
                              <div className="form-group gap-2 col-md-6">
                                <div className="d-flex form-floating ">
                                  <div className="col-md-12">
                                    <CustomDropdown
                                      labelShow
                                      placeholder={
                                        !values.prevCompanies[index]
                                          ?.company_name &&
                                        searchMap[index]?.length > 0
                                          ? ''
                                          : 'Company'
                                      }
                                      values={getSelectedCompanyValue(
                                        values.prevCompanies[index]
                                          ?.company_name,
                                        companyOptions,
                                      )}
                                      loading={isCompanyLoading}
                                      options={options}
                                      noDataLabel={getNoDataLabel(
                                        index,
                                        isCompanyLoading,
                                        searchMap,
                                      )}
                                      onChange={(selected: any) =>
                                        setFieldValue(
                                          `prevCompanies[${index}].company_name`,
                                          selected[0]?.value,
                                        )
                                      }
                                      onDropdownClose={() => {
                                        setSearchMap((prev) => ({
                                          ...prev,
                                          [index]: '',
                                        }))
                                        setAddedCompanies((prev) => ({
                                          ...prev,
                                          [index]: false,
                                        }))
                                      }}
                                      searchFn={(e: any) => {
                                        const searchVal = e.state.search
                                        setSearchMap((prev) => ({
                                          ...prev,
                                          [index]: searchVal,
                                        }))
                                        setAddedCompanies((prev) => ({
                                          ...prev,
                                          [index]: false,
                                        }))

                                        setSearchtext(searchVal)
                                      }}
                                    />
                                  </div>
                                  {companyNotInOptions(index) &&
                                    !isCompanyLoading &&
                                    !addedCompanies?.[index] && (
                                      <div style={{ width: '70px' }}>
                                        <button
                                          type="button"
                                          onClick={() => addCompany(index)}
                                          className="act-btn act-btn-primary fs-16 mt-0 w-full"
                                        >
                                          Add
                                        </button>
                                      </div>
                                    )}
                                </div>
                                <ErrorMessage
                                  name={`prevCompanies[${index}].company_name`}
                                  component="div"
                                  className="error"
                                />
                              </div>
                              {/* Start Date */}
                              <div
                                className={`form-group customStyle col-md-6`}
                              >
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
                                      input = input
                                        .replace(/\D/g, '')
                                        .slice(0, 8)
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
                                      prevValues.prevCompanies[index]
                                        ?.end_date || ''

                                    if (input.length < prevInput.length) {
                                      if (prevInput.slice(1) === '/') {
                                        input = input.slice(0, 1)
                                      }
                                    } else {
                                      input = input
                                        .replace(/\D/g, '')
                                        .slice(0, 8)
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
                              {/* Action Buttons */}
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
        )
      }}
    </Formik>
  )
}

export default DynamicForm
