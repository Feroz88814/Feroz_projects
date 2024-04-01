import React, { useState } from 'react'
import { Accordion, Card } from 'react-bootstrap'
import * as Yup from 'yup'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import { CustomDropdown } from '../../customDropdown'
import styles from '../Myaccount.module.scss'
import ImageDropZone from '../../Common/imageDropZone'
const PersonalInfo = ({ data, hidePersonalInfo }: any) => {
  const [roles, setRoles] = useState([
    {
      value: 'Chief Exectutive Officer',
      label: 'Chief Exectutive Officer',
    },
  ])
  const [company, setCompany] = useState([
    {
      value: '2',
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
      value: '3',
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

  const prevOrgInitial = {
    prevroles: '',
    prevcompany: '',
    prevyearsofexp: '',
    prevlocation: '',
    previndustry: '',
  }
  const prevOrdSchema = {
    prevroles: Yup.string().required('Enter your roles'),
    prevcompany: Yup.string().required('Enter your company'),
    prevyearsofexp: Yup.string().required('Enter your Experience'),
    prevlocation: Yup.string().required('Enter your Location'),
    previndustry: Yup.string().required('Enter your Industry'),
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
                <Formik
                  initialValues={prevOrgInitial}
                  onSubmit={(values) => console.log(values)}
                  validationSchema={prevOrdSchema}
                >
                  <Form>
                    <Accordion className={styles.previous}>
                      <Accordion.Item key="1" eventKey="1">
                        <Accordion.Header>Tesla</Accordion.Header>
                        <Accordion.Body>
                          <>
                            <div className="myaccount_form row">
                              <div
                                className={`form-floating form-group customStyle col-md-6`}
                              >
                                <CustomDropdown
                                  placeholder="Role"
                                  className={`${styles.dropdownstyle}`}
                                  values={roles}
                                  // onChange={(selected: any) => {
                                  //   setRoles(selected)
                                  //   setFieldValue('roles', selected[0].value)
                                  // }}
                                  options={data?.options?.roles}
                                />
                                <ErrorMessage
                                  className="error"
                                  name="prevroles"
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
                                  // onChange={(selected: any) => {
                                  //   setCompany(selected)
                                  //   setFieldValue('company', selected[0].value)
                                  // }}
                                  options={data?.options?.company}
                                />
                                <ErrorMessage
                                  className="error"
                                  name="prevcompany"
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
                                  // onChange={(selected: any) => {
                                  //   setYearsofexp(selected)
                                  //   setFieldValue(
                                  //     'yearsofexp',
                                  //     selected[0].value,
                                  //   )
                                  // }}
                                  options={data?.options?.yearsofexp}
                                />
                                <ErrorMessage
                                  className="error"
                                  name="prevyearsofexp"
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
                                  // onChange={(selected: any) => {
                                  //   setLocation(selected)
                                  //   setFieldValue('location', selected[0].value)
                                  // }}
                                  options={data?.options?.location}
                                />
                                <ErrorMessage
                                  className="error"
                                  name="prevlocation"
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
                                  // onChange={(selected: any) => {
                                  //   setIndustry(selected)
                                  //   setFieldValue('industry', selected[0].value)
                                  // }}
                                  options={data?.options?.industry}
                                />
                                <ErrorMessage
                                  className="error"
                                  name="previndustry"
                                  component="div"
                                />
                              </div>
                              <div>
                                <button
                                  type="submit"
                                  className="act-btn act-btn-primary px-5 fs-16 me-3"
                                >
                                  Save
                                </button>
                                <button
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
                  </Form>
                </Formik>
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
