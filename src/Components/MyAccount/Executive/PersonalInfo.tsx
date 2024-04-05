import React, { useState } from 'react'
import { Accordion, Card, FloatingLabel, Form as BForm } from 'react-bootstrap'
import * as Yup from 'yup'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import { CustomDropdown } from '../../customDropdown'
import styles from '../Myaccount.module.scss'
import ImageDropZone from '../../Common/imageDropZone'
import DatePicker from 'react-datepicker'
import {
  deletePrevCompany,
  getPrevCompanyDetails,
  prevCompanyDetails,
} from '../../../pages/api/dashboard'
import { showToast } from '../../Common/Methods'
import ModalOverlay from '../../../Onboarding/Common/screenOverlay'

const PersonalInfo = ({ data, hidePersonalInfo }: any) => {
  const [roles, setRoles] = useState([
    {
      value: 'Chief Exectutive Officer',
      label: 'Chief Exectutive Officer',
    },
  ])
  const [company, setCompany] = useState([
    {
      value: 'Fint Solution',
      label: 'Fint Solution',
    },
  ])

  const [location, setLocation] = useState([
    {
      value: 'Rochester, NY',
      label: 'Rochester, NY',
    },
  ])

  const [industry, setIndustry] = useState([
    {
      value: 'Transportation',
      label: 'Transportation',
    },
  ])

  const initialValues = {
    firstname: data?.personalInfo?.firstname,
    lastname: data?.personalInfo?.lastname,
    phone: data?.personalInfo?.phone,
    roles: '',
    company: '',
    yearsofexp: '',
    location: '',
    industry: '',
    teamsize: '',
    dirteamsize: '',
  }

  const validationSchema = Yup.object({
    firstname: Yup.string().required('Enter your first name'),
    lastname: Yup.string().required('Enter your last name'),
    phone: Yup.string().required('Enter your phone'),
    roles: Yup.string().required('Enter your roles'),
    company: Yup.string().required('Enter your company'),
    yearsofexp: Yup.string().required('Enter your Experience'),
    location: Yup.string().required('Enter your Location'),
    industry: Yup.string().required('Enter your Industry'),
    teamsize: Yup.string().required('Enter Team size'),
    dirteamsize: Yup.string().required('Enter Direct Team size'),
  })

  const onSubmit = (values: any) => {
    const formData = new FormData()
    formData.append('first_name', values.firstname)
    formData.append('last_name', values.lastname)
    formData.append('mobile', values.phone)
    formData.append('location', values.location)
    formData.append('company', values.company)
    formData.append('user_profile', image)
    formData.append('teamsize', values.teamsize)
    formData.append('dirteamsize', values.dirteamsize)
    console.log(formData)
  }

  const [image, setImage] = useState<any>(null)

  const [date, setDate] = useState<any>(new Date())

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

  const prevOrgSubmit = () => {
    setLoading(true)
    prevCompanyDetails(prevOrgData)
      .then((res) => showToast(res.data.message,'success'))
      .catch((err) => showToast(err.message))
      .finally(() => setLoading(false))
  }

  const deleteCompany = (id: string, index: number) => {
    setLoading(true)
    deletePrevCompany(id)
      .then((res) => {
        showToast(res.data.message)
        setPrevOrgData(prevOrgData.filter((_, idx) => idx !== index))
      })
      .catch((err) => showToast(err.message))
      .finally(() => setLoading(false))
  }

  React.useEffect(() => {
    getPrevCompanyDetails()
      .then((res) => setPrevOrgData(res.data.data))
      .catch((err) => showToast(err.message))
  }, [])

  return (
    <div>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        {({ setFieldValue }) => (
          <Form>
            <Card className="mt-4 p-4">
              <h3 className="fs-24">Personal Information</h3>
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
                  {hidePersonalInfo && (
                    <div
                      className={`form-floating form-group customStyle col-md-6`}
                    >
                      <CustomDropdown
                        placeholder="Role"
                        className={`${styles.dropdownstyle}`}
                        values={roles}
                        onChange={(selected: any) => {
                          setRoles(selected)
                          setFieldValue('roles', selected[0].value)
                        }}
                        options={data?.options?.roles}
                      />
                      <ErrorMessage
                        className="error"
                        name="roles"
                        component="div"
                      />
                    </div>
                  )}
                  <div className="form-floating form-group col-md-6">
                    <Field
                      type="text"
                      className="form-control act-border-gray fs-18"
                      name="phone"
                      id="phone"
                      autocomplete="off"
                      placeholder=" "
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
                  <div className="form-floating form-group col-md-6">
                    <div className="static-text">Email</div>
                    <p className="fs-20">{data?.personalInfo?.email}</p>
                  </div>
                </div>
              </Card.Body>
            </Card>
            {!hidePersonalInfo && (
              <Card className="mt-4 p-4">
                <h3 className="fs-24">Current Industry Information</h3>
                <Card.Body className="ps-0">
                  <div className="myaccount_form row">
                    <div
                      className={`form-floating form-group customStyle col-md-6`}
                    >
                      <CustomDropdown
                        placeholder="Role"
                        className={`${styles.dropdownstyle}`}
                        values={roles}
                        onChange={(selected: any) => {
                          setRoles(selected)
                          setFieldValue('roles', selected[0].value)
                        }}
                        options={data?.options?.roles}
                      />
                      <ErrorMessage
                        className="error"
                        name="roles"
                        component="div"
                      />
                    </div>
                    <div
                      className={`form-floating form-group customStyle col-md-6`}
                    >
                      <CustomDropdown
                        placeholder="Current Company"
                        className={`${styles.dropdownstyle}`}
                        values={company}
                        onChange={(selected: any) => {
                          setCompany(selected)
                          setFieldValue('company', selected[0].value)
                        }}
                        options={data?.options?.company}
                      />
                      <ErrorMessage
                        className="error"
                        name="company"
                        component="div"
                      />
                    </div>
                    <div
                      className={`form-floating form-group customStyle col-md-6`}
                    >
                      <DatePicker
                        dateFormat="MM/dd/yyyy"
                        selected={date}
                        onChange={(e) => setDate(e)}
                        customInput={
                          <CustomDatePickerInput label="Started Working on" />
                        }
                      />
                      <ErrorMessage
                        className="error"
                        name="yearsofexp"
                        component="div"
                      />
                    </div>
                    <div
                      className={`form-floating form-group customStyle col-md-6`}
                    >
                      <CustomDropdown
                        placeholder="Location"
                        className={`${styles.dropdownstyle}`}
                        values={location}
                        onChange={(selected: any) => {
                          setLocation(selected)
                          setFieldValue('location', selected[0].value)
                        }}
                        options={data?.options?.location}
                      />
                      <ErrorMessage
                        className="error"
                        name="location"
                        component="div"
                      />
                    </div>
                    <div
                      className={`form-floating form-group customStyle col-md-6`}
                    >
                      <CustomDropdown
                        placeholder="Industry"
                        className={`${styles.dropdownstyle}`}
                        values={industry}
                        onChange={(selected: any) => {
                          setIndustry(selected)
                          setFieldValue('industry', selected[0].value)
                        }}
                        options={data?.options?.industry}
                      />
                      <ErrorMessage
                        className="error"
                        name="industry"
                        component="div"
                      />
                    </div>
                    <div className="form-floating form-group col-md-6">
                      <Field
                        type="number"
                        className="form-control act-border-gray fs-18"
                        name="teamsize"
                        id="teamsize"
                        autocomplete="off"
                        placeholder=" "
                      />
                      <label
                        htmlFor="floatingInput"
                        className="form-label fs-20"
                      >
                        Team Size
                      </label>
                      <ErrorMessage
                        className="error"
                        name="team size"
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
                      <label
                        htmlFor="floatingInput"
                        className="form-label fs-20"
                      >
                        Direct Team Size
                      </label>
                      <ErrorMessage
                        className="error"
                        name="Direct team size"
                        component="div"
                      />
                    </div>
                  </div>
                </Card.Body>
              </Card>
            )}
            <Card className="mt-4 p-4">
              <h3 className="fs-24">Previous Company Information</h3>
              <Card.Body className="ps-0">
                {prevOrgData?.map((org, index) => (
                  <Accordion
                    defaultActiveKey={index + 'key'}
                    key={index}
                    className={`${styles.previous} ${index > 0 ? 'mt-3' : ''}`}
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
                              className={`${styles.dropdownstyle}`}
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
                          </div>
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
                          <div
                            className={`form-floating form-group customStyle col-md-6`}
                          >
                            <FloatingLabel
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
                            </FloatingLabel>
                          </div>
                          <div
                            className={`form-floating form-group customStyle col-md-6`}
                          >
                            <CustomDropdown
                              placeholder="Industry"
                              className={`${styles.dropdownstyle}`}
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
                              onClick={() => {
                                deleteCompany(org._id, index)
                              }}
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
                  className={`act-btn px-4 fs-14 act-border-pri-info ${
                    prevOrgData?.length > 0 ? 'mt-3' : ''
                  }`}
                >
                  Add
                </button>
              </Card.Body>
            </Card>
            <ImageDropZone image={image} setImage={setImage} />
            <div className="col-12 m-4 ms-0">
              <button type="submit" className="act-btn act-btn-primary">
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
