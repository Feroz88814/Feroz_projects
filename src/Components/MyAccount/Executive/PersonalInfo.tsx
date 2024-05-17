import React, { useEffect, useState } from 'react'
import { Accordion, Card, FloatingLabel, Form as BForm } from 'react-bootstrap'
import * as Yup from 'yup'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import { CustomDropdown } from '../../customDropdown'
import styles from '../Myaccount.module.scss'
import ImageDropZone from '../../Common/imageDropZone'
import DatePicker from 'react-datepicker'
import {
  changeCurrentDetails,
  deletePrevCompany,
  getProfileDetails,
  prevCompanyDetails,
} from '../../../pages/api/dashboard'
import { showToast } from '../../Common/Methods'
import ModalOverlay from '../../../Onboarding/Common/screenOverlay'
import { updateUserdetails } from '../../../pages/api/onboarding'
import {
  searchCompanyData,
  searchLocationData,
} from '../../../pages/api/companiesLite'

const PersonalInfo = ({ data }: any) => {
  const [savedData, setSavedData] = useState<any>({})
  const [curCompany, setCurCompany] = useState<any>({})

  const initialValues = {
    firstname: savedData?.first_name,
    lastname: savedData?.last_name,
    phone: savedData?.mobile,
    // roles: '',
    // company: curCompany?.company_name,
    // yearsofexp: curCompany?.start_date,
    location: curCompany?.location,
    // industry: curCompany?.industry,
    teamsize: curCompany?.team_size,
    dirteamsize: curCompany?.direct_team_size,
  }

  const validationSchema = Yup.object({
    firstname: Yup.string().required('Enter your first name'),
    lastname: Yup.string().required('Enter your last name'),
    phone: Yup.string()
      .matches(/^[0-9]+$/, 'Please enter only numeric characters')
      .required('Enter your phone'),
    // roles: Yup.string().required('Enter your roles'),
    // company: Yup.string().required('Enter your company'),
    // yearsofexp: Yup.string().required('Enter the start date'),
    location: Yup.string().required('Enter your Location'),
    // industry: Yup.string().required('Enter your Industry'),
    teamsize: Yup.string().required('Enter Team size'),
    dirteamsize: Yup.string().required('Enter Direct Team size'),
  })
  const [locationData, setLocationData] = useState<any>()
  useEffect(() => {
    searchLocationData().then((res: any) => {
      if (res?.data.success) {
        setLocationData(res.data.data)
      } else {
        console.log('Failed to fetch company data')
      }
    })
  }, [])

  const onSubmit = (values: any) => {
    const formData = new FormData()
    formData.append('first_name', values.firstname)
    formData.append('last_name', values.lastname)
    formData.append('mobile', values.phone)
    formData.append('location', values.location)
    // formData.append('company', values.company)
    formData.append('user_profile', image)
    formData.append('team_size', values.teamsize)
    formData.append('direct_team_size', values.dirteamsize)
    setLoading(true)
    changeCurrentDetails(formData)
      .then((res) => {
        showToast(res.data.message, 'success')
        updateUserdetails()
        setTimeout(() => {
          window.location.reload()
        }, 800)
      })
      .catch((err) => showToast(err.message))
      .finally(() => setLoading(false))
  }
 
  const [image, setImage] = useState<any>(null)

  // const [date, setDate] = useState<any>(null)

  const CustomDatePickerInput = (props: any) => (
    <FloatingLabel label={props.label} className={styles.float_label}>
      <BForm.Control {...props} />
    </FloatingLabel>
  )

  const [rangeStart, setRangeStart] = useState<any>(new Date())

  const defaultEndDate = new Date()

  defaultEndDate.setDate(defaultEndDate.getDate() + 7)

  const [rangeEnd, setRangeEnd] = useState<any>(defaultEndDate)

  const [prevOrgData, setPrevOrgData] = useState<any[]>([])

  const handleChange = (index: any, key: any, value: any) => {
    const updatedFormData = [...prevOrgData]
    updatedFormData[index][key] = value
    setPrevOrgData(updatedFormData)
  }

  const [loading, setLoading] = useState(false)

  const [curStatusChanged, setCurStatusChanged] = useState(false)

  const prevOrgSubmit = () => {
    setLoading(true)
    prevCompanyDetails(prevOrgData)
      .then((res) => {
        showToast(res.data.message, 'success')
        setCurStatusChanged(!curStatusChanged)
        setPrevOrgData([])
      })
      .catch((err) => showToast(err.message))
      .finally(() => setLoading(false))
  }

  const [optionsData, setOptionsData] = useState<any[]>()
  useEffect(() => {
    const reqBody = {
      searchtext: '',
    }
    searchCompanyData(reqBody).then((res: any) => {
      if (res?.data.success) {
        console.log('', res.data.success)
        setOptionsData(res.data.data.results)
      } else {
        console.log('Failed to fetch company data')
      }
    })
  }, [])
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let inputValue = e.target.value

    inputValue = inputValue.replace(/\D/g, '')

    e.target.value = inputValue
  }
  const deleteCompany = (id: string) => {
    setLoading(true)
    deletePrevCompany(id)
      .then((res) => {
        showToast(res.data.message)
        setCurStatusChanged(!curStatusChanged)
      })
      .catch((err) => showToast(err.message))
      .finally(() => setLoading(false))
  }
  React.useEffect(() => {
    setLoading(true)
    getProfileDetails()
      .then((res) => {
        setSavedData(res.data.data[0])
        setCurCompany(res.data.data[0]?.userAnswers[0])
      })
      .catch((err) => showToast(err.message))
      .finally(() => setLoading(false))
  }, [curStatusChanged])

  const StaticValue = ({ desc, value }: any) => (
    <div className="form-floating form-group col-md-6">
      <div className="static-text">{desc}</div>
      <p className="fs-20">{value}</p>
    </div>
  )
  const options = optionsData?.map((el: any, index: number) => ({
    value: el.name,
    label: el.name,
    key: index, // Assign a unique key using index
  }))
  return (
    <div>
      <Formik
        enableReinitialize
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        {({ setFieldValue }) => (
          <Form>
            <Card className="mt-4 p-4">
              <h3 className={styles.head}>Personal Information</h3>
              <Card.Body className="ps-0">
                <div className="myaccount_form row">
                  <div className="form-floating form-group col-md-6">
                    <Field
                      type="text"
                      className="form-control act-border-gray fs-18"
                      name="firstname"
                      id="firstname"
                      autocomplete="off"
                      placeholder=" "
                    />
                    <label htmlFor="floatingInput" className="form-label fs-20">
                      First Name*
                    </label>
                    <ErrorMessage
                      className="error"
                      name="firstname"
                      component="div"
                    />
                  </div>
                  <div className="form-floating form-group col-md-6">
                    <Field
                      type="text"
                      className="form-control act-border-gray fs-18"
                      name="lastname"
                      id="lastname"
                      autocomplete="off"
                      placeholder=" "
                    />
                    <label htmlFor="floatingInput" className="form-label fs-20">
                      Last Name*
                    </label>
                    <ErrorMessage
                      className="error"
                      name="lastname"
                      component="div"
                    />
                  </div>
                  <StaticValue desc="Email" value={savedData?.user_email} />
                  <div className="form-floating form-group col-md-6">
                    <Field
                      type="text"
                      className="form-control act-border-gray fs-18"
                      name="phone"
                      id="phone"
                      autocomplete="off"
                      placeholder=" "
                      onKeyDown={handlePhoneChange}
                    />
                    <label htmlFor="floatingInput" className="form-label fs-20">
                      Phone Number
                    </label>
                    <ErrorMessage
                      className="error"
                      name="phone"
                      component="div"
                    />
                  </div>
                </div>
              </Card.Body>
            </Card>
            <Card className="mt-4 p-4">
              <h3 className="fs-24">Current Industry Information</h3>
              <Card.Body className="ps-0">
                <div className="myaccount_form row">
                  {/* <div
                    className={`form-floating form-group customStyle col-md-6`}
                  >
                    <CustomDropdown
                      placeholder="Role"
                      className={`${styles.dropdownstyle}`}
                      values={data?.options?.roles?.filter(
                        (o: any) => o.value === curCompany.role,
                      )}
                      onChange={(selected: any) =>
                        setFieldValue('roles', selected[0]?.value)
                      }
                      options={data?.options?.roles}
                    />
                    <ErrorMessage
                      className="error"
                      name="roles"
                      component="div"
                    />
                  </div> */}
                  <StaticValue desc="Role" value={curCompany?.role} />
                  <StaticValue
                    desc="Current Company"
                    value={curCompany?.company_name}
                  />
                  {/* <div className="form-floating form-group col-md-6">
                    <Field
                      type="text"
                      className="form-control act-border-gray fs-18"
                      name="company"
                      id="company"
                      autocomplete="off"
                      placeholder=" "
                    />
                    <label htmlFor="floatingInput" className="form-label fs-20">
                      Current Company
                    </label>
                    <ErrorMessage
                      className="error"
                      name="company"
                      component="div"
                    />
                  </div> */}
                  {/* <div
                    className={`form-floating form-group customStyle col-md-6`}
                  >
                    <DatePicker
                      dateFormat="MM/dd/yyyy"
                      selected={date || curCompany?.start_date}
                      onChange={(e) => setDate(e?.toISOString())}
                      customInput={
                        <CustomDatePickerInput label="Started Working on" />
                      }
                    />
                    <ErrorMessage
                      className="error"
                      name="yearsofexp"
                      component="div"
                    />
                  </div> */}
                  <StaticValue
                    desc="Experience"
                    value={curCompany?.total_experience}
                  />
                  <div className="form-floating form-group col-md-6">
                    <CustomDropdown
                      placeholder="Location"
                      className={`${styles.dropdownstyle}`}
                      values={
                        locationData &&
                        locationData.map((location: any) => ({
                          label: location.state,
                          value: location.state,
                        }))
                      }
                      value={initialValues.location}
                      labelShow
                      onChange={(selected: any) => {
                        console.log(selected[0].value)
                        setFieldValue('location', selected[0]?.value)
                      }}
                      options={
                        locationData &&
                        locationData.map((location: any) => ({
                          label: location.state,
                          value: location.state,
                        }))
                      }
                    />
                    <ErrorMessage
                      className="error"
                      name="location"
                      component="div"
                    />
                  </div>
                  {/* <div
                    className={`form-floating form-group customStyle col-md-6`}
                  >
                    <CustomDropdown
                      placeholder="Industry"
                      className={`${styles.dropdownstyle}`}
                      values={data?.options?.industry?.filter(
                        (ind: any) => ind.value === curCompany?.industry,
                      )}
                      onChange={(selected: any) =>
                        setFieldValue('industry', selected[0]?.value)
                      }
                      options={data?.options?.industry}
                    />
                    <ErrorMessage
                      className="error"
                      name="industry"
                      component="div"
                    />
                  </div> */}
                  <StaticValue desc="Industry" value={curCompany?.industry} />
                  <div className="form-floating form-group col-md-6">
                    <Field
                      type="number"
                      className="form-control act-border-gray fs-18"
                      name="teamsize"
                      id="teamsize"
                      autocomplete="off"
                      placeholder=" "
                    />
                    <label htmlFor="floatingInput" className="form-label fs-20">
                      Team size
                    </label>
                    <ErrorMessage
                      className="error"
                      name="teamsize"
                      component="div"
                    />
                  </div>
                  <div className="form-floating form-group col-md-6">
                    <Field
                      type="number"
                      className="form-control act-border-gray fs-18"
                      name="dirteamsize"
                      id="dirteamsize"
                      autocomplete="off"
                      placeholder=" "
                    />
                    <label htmlFor="floatingInput" className="form-label fs-20">
                      Direct Team Size
                    </label>
                    <ErrorMessage
                      className="error"
                      name="dirteamsize"
                      component="div"
                    />
                  </div>
                </div>
              </Card.Body>
            </Card>
            <Card className="mt-4 p-4">
              <h3 className="fs-24">Previous Company Information</h3>
              <Card.Body className="ps-0">
                {savedData?.userAnswers?.length > 0 &&
                  savedData?.userAnswers
                    ?.slice(1)
                    .map((item: any, index: any) => (
                      <Accordion
                        // defaultActiveKey={index + 'key'}
                        key={index}
                        className={`${styles.previous} ${
                          index > 0 ? 'mt-3' : ''
                        }`}
                      >
                        <Accordion.Item eventKey={index + 'key'}>
                          <Accordion.Header>
                            {item.company_name}
                          </Accordion.Header>
                          <Accordion.Body>
                            <div className="myaccount_form row">
                              <StaticValue desc="Role" value={item.role} />
                              <StaticValue
                                desc="Company"
                                value={item.company_name}
                              />
                              {/* <CustomDropdown
                                name="company_name"
                                onChange={(selected: any) => {
                                  console.log("Selected company:", selected[0].value);
                                  setSelectedCompany(selected[0].value);
                                }}
                                options={options}
                              /> */}
                              <StaticValue
                                desc="Start Date"
                                value={item.start_date}
                              />
                              <StaticValue
                                desc="End Date"
                                value={item.end_date}
                              />
                              <StaticValue
                                desc="Location"
                                value={item.location}
                              />
                              <StaticValue
                                desc="Industry"
                                value={item.industry}
                              />
                            </div>
                            <div>
                              <button
                                onClick={() => deleteCompany(item._id)}
                                type="reset"
                                className="act-btn px-5 fs-16 act-border-pri-info"
                              >
                                Delete
                              </button>
                            </div>
                          </Accordion.Body>
                        </Accordion.Item>
                      </Accordion>
                    ))}
                {prevOrgData?.map((org, index) => (
                  <Accordion
                    defaultActiveKey={index + 'key'}
                    key={index}
                    className={`${styles.previous} mt-3`}
                  >
                    <Accordion.Item eventKey={index + 'key'}>
                      <Accordion.Header>
                        {prevOrgData[index].company_name || 'Company Info'}{' '}
                      </Accordion.Header>
                      <Accordion.Body>
                        <div className="myaccount_form row">
                          <div
                            className={`form-floating form-group customStyle col-md-6`}
                          >
                            <CustomDropdown
                              placeholder="Role"
                              className={styles.dropdownstyle}
                              labelShow
                              values={data?.options?.roles?.filter(
                                (role: any) =>
                                  role.value === prevOrgData[index].role,
                              )}
                              onChange={(selected: any) =>
                                handleChange(index, 'role', selected[0]?.value)
                              }
                              options={data?.options?.roles}
                            />
                          </div>
                          <div
                            className={`form-floating form-group customStyle col-md-6`}
                          >
                            <CustomDropdown
                              placeholder="company"
                              className={styles.dropdownstyle}
                              values={options?.filter(
                                (role: any) => role.value === org.company_name,
                              )}
                              onChange={(selected: any) =>
                                handleChange(
                                  index,
                                  'company_name',
                                  selected[0]?.value,
                                )
                              }
                              options={options}
                            />
                          </div>

                          {/* <div
                            className={`form-floating form-group customStyle col-md-6`}
                          >
                            <FloatingLabel
                              label="Company"
                              className={styles.float_label}
                            >
                              <BForm.Control
                                value={org.company_name}
                                onChange={(e) =>
                                  handleChange(
                                    index,
                                    'company_name',
                                    e.target.value,
                                  )
                                }
                              />
                            </FloatingLabel>
                          </div> */}
                          <div
                            className={`form-floating form-group customStyle col-md-6`}
                          >
                            <DatePicker
                              selectsStart
                              selected={rangeStart}
                              startDate={rangeStart}
                              endDate={rangeEnd}
                              onChange={(d) => {
                                setRangeStart(d)
                                handleChange(index, 'start_date', d)
                              }}
                              customInput={
                                <CustomDatePickerInput label="Start Date" />
                              }
                            />
                          </div>
                          <div
                            className={`form-floating form-group customStyle col-md-6`}
                          >
                            <DatePicker
                              selectsEnd
                              selected={rangeEnd}
                              startDate={rangeStart}
                              minDate={rangeStart}
                              endDate={rangeEnd}
                              onChange={(d) => {
                                setRangeEnd(d)
                                handleChange(index, 'end_date', d)
                              }}
                              customInput={
                                <CustomDatePickerInput label="End Date" />
                              }
                            />
                          </div>
                          <div className="form-floating form-group customStyle col-md-6">
                            {/* <FloatingLabel
                              label="Location"
                              className={styles.float_label}
                            >
                              <BForm.Control
                                value={org.location}
                                onChange={(e) =>
                                  handleChange(
                                    index,
                                    'location',
                                    e.target.value,
                                  )
                                }
                              />
                            </FloatingLabel> */}
                            <CustomDropdown
                              placeholder="Location"
                              className={`${styles.dropdownstyle}`}
                              labelShow
                              values={locationData
                                ?.map((location: any) => ({
                                  label: location.state,
                                  value: location.state,
                                }))
                                ?.filter(
                                  (st: any) => st.label === org.location,
                                )}
                              options={
                                locationData &&
                                locationData.map((location: any) => ({
                                  label: location.state,
                                  value: location.state,
                                }))
                              }
                              onChange={(selected: any) =>
                                handleChange(
                                  index,
                                  'location',
                                  selected[0]?.value,
                                )
                              }
                            />
                          </div>
                          <div
                            className={`form-floating form-group customStyle col-md-6`}
                          >
                            <CustomDropdown
                              placeholder="Industry"
                              className={`${styles.dropdownstyle}`}
                              labelShow
                              values={data?.options?.industry?.filter(
                                (ind: any) =>
                                  ind.value === prevOrgData[index].industry,
                              )}
                              onChange={(selected: any) =>
                                handleChange(
                                  index,
                                  'industry',
                                  selected[0]?.value,
                                )
                              }
                              options={data?.options?.industry}
                            />
                          </div>
                          <div>
                            {prevOrgData.length - 1 === index && (
                              <button
                                onClick={prevOrgSubmit}
                                type="reset"
                                className="act-btn act-btn-primary px-5 fs-16 me-3"
                              >
                                Save
                              </button>
                            )}
                            <button
                              onClick={() =>
                                setPrevOrgData(
                                  prevOrgData.filter((_, idx) => idx !== index),
                                )
                              }
                              type="reset"
                              className="act-btn px-5 fs-16 act-border-pri-info"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </Accordion.Body>
                    </Accordion.Item>
                  </Accordion>
                ))}
                {savedData?.userAnswers?.length + prevOrgData.length < 8 && (
                  <button
                    type="reset"
                    onClick={() =>
                      setPrevOrgData([
                        ...prevOrgData,
                        {
                          company_name: '',
                          role: '',
                          experience: '',
                          location: '',
                          industry: '',
                          start_date: '',
                          end_date: '',
                        },
                      ])
                    }
                    className="act-btn px-4 fs-14 act-border-pri-info mt-3"
                  >
                    Add
                  </button>
                )}
              </Card.Body>
            </Card>
            <ImageDropZone image={image} setImage={setImage} />
            <div className="col-12 m-4 ms-0 d-flex justify-content-center">
              <button type="submit" className="act-btn act-btn-primary ">
                Save Changes
              </button>
            </div>
          </Form>
        )}
      </Formik>
      {loading && <ModalOverlay />}
    </div>
  )
}
export default PersonalInfo
