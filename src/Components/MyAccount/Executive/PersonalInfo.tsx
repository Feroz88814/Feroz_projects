import React, { useState } from 'react'
import { Card } from 'react-bootstrap'
import * as Yup from 'yup'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import { CustomDropdown } from '../../customDropdown'
import styles from '../Myaccount.module.scss'
import ImageDropZone from '../../Common/imageDropZone'
const PersonalInfo = ({ data }: any) => {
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
    email: data?.personalInfo?.email,
  }

  const validationSchema = Yup.object({
    firstname: Yup.string().required('Enter your first name'),
    lastname: Yup.string().required('Enter your last name'),
    phone: Yup.string().required('Enter your phone'),
  })
  const onSubmit = (values: any) => {
    console.log(values)
    const formData = new FormData()
    formData.append('email-id', values.email)
    formData.append('full-name', values.labelText)
    formData.append('message', values.message)
    formData.append('lookingfor', values.selectedOption)
    formData.append('company', values.company)
    console.log(formData)
  }

  const [image, setImage] = useState<any>()

  return (
    <div>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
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
                <div className="form-floating form-group col-md-6">
                  <div className="static-text">Email</div>
                  <p className="fs-20">{data?.personalInfo?.email}</p>
                </div>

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

                {/* <div className="col-md-12">
                <button type="submit" className="act-btn act-btn-primary">
                  Save Changes
                </button>
              </div> */}
              </div>
            </Card.Body>
          </Card>
          <Card className="mt-4 p-4">
            <h3 className="fs-24">Current Industry Information</h3>
            <Card.Body className="ps-0">
              <div className="myaccount_form row">
                <div
                  className={`form-floating form-group customStyle col-md-6`}
                >
                  <Field
                    name="roles"
                    render={({ field }: any) => (
                      <CustomDropdown
                        {...field}
                        placeholder="Role"
                        className={`${styles.dropdownstyle}`}
                        values={roles}
                        onChange={(selected: any) => setRoles(selected)}
                        options={data?.options?.roles}
                      />
                    )}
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
                  <Field
                    name="company"
                    render={({ field }: any) => (
                      <CustomDropdown
                        {...field}
                        placeholder="Current Company"
                        className={`${styles.dropdownstyle}`}
                        values={company}
                        onChange={(selected: any) => setCompany(selected)}
                        options={data?.options?.company}
                      />
                    )}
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
                  <Field
                    name="yearsofexp"
                    render={({ field }: any) => (
                      <CustomDropdown
                        {...field}
                        placeholder="Years of Expericence"
                        className={`${styles.dropdownstyle}`}
                        values={yearsofexp}
                        onChange={(selected: any) => setYearsofexp(selected)}
                        options={data?.options?.yearsofexp}
                      />
                    )}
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
                  <Field
                    name="location"
                    render={({ field }: any) => (
                      <CustomDropdown
                        {...field}
                        placeholder="Location"
                        className={`${styles.dropdownstyle}`}
                        values={location}
                        onChange={(selected: any) => setLocation(selected)}
                        options={data?.options?.location}
                      />
                    )}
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
                  <Field
                    name="industry"
                    render={({ field }: any) => (
                      <CustomDropdown
                        {...field}
                        placeholder="Industry"
                        className={`${styles.dropdownstyle}`}
                        values={industry}
                        onChange={(selected: any) => setIndustry(selected)}
                        options={data?.options?.industry}
                      />
                    )}
                  />
                  <ErrorMessage
                    className="error"
                    name="industry"
                    component="div"
                  />
                </div>
              </div>
            </Card.Body>
          </Card>
          <ImageDropZone image={image} setImage={setImage} />
          <div className="col-12 m-4 ms-0">
            <button type="submit" className="act-btn act-btn-primary">
              Save Changes
            </button>
          </div>
        </Form>
      </Formik>
    </div>
  )
}
export default PersonalInfo
