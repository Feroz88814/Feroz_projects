import React, { useState } from 'react'
import { Accordion, Card } from 'react-bootstrap'
import * as Yup from 'yup'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import { CustomDropdown } from '../../customDropdown'
import styles from '../Myaccount.module.scss'
import ImageDropZone from '../../Common/imageDropZone'
import { prevCompanyDetails } from '../../../pages/api/dashboard'
import { showToast } from '../../Common/Methods'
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
  const [yearsofexp, setYearsofexp] = useState([
    {
      value: '2',
      label: '22',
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

  const [prevOrgData, setPrevOrgData] = useState<any[]>([])
  const handleChange = (index: any, key: any, value: any) => {
    const updatedFormData = [...prevOrgData]
    updatedFormData[index][key] = value
    setPrevOrgData(updatedFormData)
  }

  const prevOrgSubmit = () => {
    prevCompanyDetails(prevOrgData)
      .then((res) => console.log(res.data))
      .catch((err) => showToast(err.message))
  }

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
                      <CustomDropdown
                        placeholder="Years of Expericence"
                        className={`${styles.dropdownstyle}`}
                        values={yearsofexp}
                        onChange={(selected: any) => {
                          setYearsofexp(selected)
                          setFieldValue('yearsofexp', selected[0].value)
                        }}
                        options={data?.options?.yearsofexp}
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
                {prevOrgData.map((org, index) => (
                  <Accordion
                    defaultActiveKey="0key"
                    key={index}
                    className={`${styles.previous} ${index > 0 ? 'mt-3' : ''}`}
                  >
                    <Accordion.Item
                      key={index + 'key'}
                      eventKey={index + 'key'}
                    >
                      <Accordion.Header>Company Info</Accordion.Header>
                      <Accordion.Body>
                        <>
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
                                  handleChange(
                                    index,
                                    'role',
                                    selected[0]?.value,
                                  )
                                }
                                options={data?.options?.roles}
                              />
                            </div>
                            <div
                              className={`form-floating form-group customStyle col-md-6`}
                            >
                              <CustomDropdown
                                placeholder="Current Company"
                                className={`${styles.dropdownstyle}`}
                                values={data?.options?.company?.filter(
                                  (el: any) =>
                                    el.value ===
                                    prevOrgData[index].company_name,
                                )}
                                onChange={(selected: any) =>
                                  handleChange(
                                    index,
                                    'company_name',
                                    selected[0]?.value,
                                  )
                                }
                                options={data?.options?.company}
                              />
                            </div>
                            <div
                              className={`form-floating form-group customStyle col-md-6`}
                            >
                              <CustomDropdown
                                placeholder="Years of Expericence"
                                className={`${styles.dropdownstyle}`}
                                values={data?.options?.yearsofexp?.filter(
                                  (exp: any) =>
                                    exp.value === prevOrgData[index].experience,
                                )}
                                onChange={(selected: any) =>
                                  handleChange(
                                    index,
                                    'experience',
                                    selected[0]?.value,
                                  )
                                }
                                options={data?.options?.yearsofexp}
                              />
                            </div>
                            <div
                              className={`form-floating form-group customStyle col-md-6`}
                            >
                              <CustomDropdown
                                placeholder="Location"
                                className={`${styles.dropdownstyle}`}
                                values={data?.options?.location?.filter(
                                  (loc: any) =>
                                    loc.value === prevOrgData[index].location,
                                )}
                                onChange={(selected: any) =>
                                  handleChange(
                                    index,
                                    'location',
                                    selected[0]?.value,
                                  )
                                }
                                options={data?.options?.location}
                              />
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
                                onClick={() =>
                                  setPrevOrgData(
                                    prevOrgData.filter(
                                      (_, idx) => idx !== index,
                                    ),
                                  )
                                }
                                type="reset"
                                className="act-btn px-5 fs-16 act-border-pri-info"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        </>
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
                      },
                    ])
                  }
                  className={`act-btn px-4 fs-14 act-border-pri-info ${
                    prevOrgData.length > 0 ? 'mt-3' : ''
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
    </div>
  )
}
export default PersonalInfo
