import React, { useState } from 'react'
import { Card } from 'react-bootstrap'
import * as Yup from 'yup'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import { CustomDropdown } from '../../customDropdown'
//import axios from 'axios'

const PersonalInfo = ({ data }: any) => {
  console.log(data, 'data')
  const [roles, setRoles] = useState([
    {
      value: 'Chief Exectutive Officer',
      label: 'Chief Exectutive Officer',
    },
  ])
  console.log(roles, 'roles')
  const initialValues = {
    firstname: data?.firstname,
    lastname: data?.lastname,
    roles: data?.roles,
    phone: data?.phone,
    email: data?.email,
  }
  const options = [
    { value: 'Chief Exectutive Officer', label: 'Chief Exectutive Officer' },
    { value: 'C-Suite Executive', label: 'C-Suite Executive' },
    { value: 'C-Level Successor', label: 'C-Level Successor' },
  ]

  const validationSchema = Yup.object({
    firstname: Yup.string().required('Enter your first name'),
    lastname: Yup.string().required('Enter your last name'),
    roles: Yup.string().required('Select your role'),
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
    // axios.post(
    //   'https://terra-cms.irepo.in/actualized-cms/wp-json/contact-form-7/v1/contact-forms/6/feedback',
    //   formData,
    // )
  }

  return (
    <div>
      <Card className="mt-4 p-4">
        <h3>Personal Information</h3>
        <Card.Body className="ps-0">
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={onSubmit}
          >
            <Form className="myaccount_form row">
              <div className="form-floating form-group col-6">
                <Field
                  type="text"
                  className="form-control act-border-gray fs-20"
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
              <div className="form-floating form-group col-6">
                <Field
                  type="text"
                  className="form-control act-border-gray fs-20"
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
              <div className={`form-group col-6`}>
                <Field
                  name="roles"
                  render={({ field }: any) => (
                    <CustomDropdown
                      {...field}
                      placeholder="Select Role"
                      values={roles}
                      onChange={(selected: any) => setRoles(selected)}
                      options={options}
                    />
                    // <CustomDropdown
                    //   {...field}
                    //   default="Chief Exectutive Officer"
                    //   options={options}
                    //   value="Chief Exectutive Officer"
                    //   placeholder="Select your role"
                    //   onChange={(selected: any) => {
                    //     form.setFieldValue(
                    //       'roles',
                    //       selected[0]?.value || 'Chief Exectutive Officer',
                    //     )
                    //   }}
                    // />
                  )}
                />
                <ErrorMessage className="error" name="roles" component="div" />
              </div>

              <div className="form-floating form-group col-6">
                <Field
                  type="text"
                  className="form-control act-border-gray fs-20"
                  name="phone"
                  id="phone"
                  autocomplete="off"
                  placeholder=" "
                />
                <label htmlFor="floatingInput" className="form-label fs-20">
                  Phone Number
                </label>
                <ErrorMessage className="error" name="phone" component="div" />
              </div>

              <div className="form-floating form-group col-6">
                <div className="static-text">Email</div>
                <p>{data?.email}</p>
              </div>

              <div className="col-md-12">
                <button type="submit" className="act-btn act-btn-primary">
                  Save Changes
                </button>
              </div>
            </Form>
          </Formik>
        </Card.Body>
      </Card>
    </div>
  )
}
export default PersonalInfo
