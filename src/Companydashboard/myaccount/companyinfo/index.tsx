import React, { useState } from 'react'
import { Card } from 'react-bootstrap'
import Form from 'react-bootstrap/Form'
import * as Yup from 'yup'
import { ErrorMessage, Field, Formik } from 'formik'
import { CustomDropdown } from '../../customDropdown'
import styles from '../../../Components/MyAccount/Myaccount.module.scss'
import ImageDropZone from '../../../Components/Common/imageDropZone'
const PersonalInfo = ({ data }: any) => {
  const [yearsofexp, setYearsofexp] = useState([
    {
      value: '2',
      label: '22',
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
    weburl: Yup.string().required('Enter website URL'),
  })

  const onSubmit = (values: any) => {
    const formData = new FormData()
    formData.append('first_name', values.firstname)
    formData.append('last_name', values.lastname)
    formData.append('mobile', values.phone)
    formData.append('location', values.location)
    formData.append('company', values.company)
    if (image) {
      formData.append('user_profile', image)
    }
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
              <h3 className="fs-24">Company Information</h3>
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
                      Name of the organisation*
                    </label>
                    <ErrorMessage
                      className="error"
                      name="firstname"
                      component="div"
                    />
                  </div>
                  <div className="form-floating form-group col-md-6">
                    <CustomDropdown
                      placeholder="Location"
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
                      name="lastname"
                      component="div"
                    />
                  </div>
                  <div className="form-floating form-group col-md-6">
                    <CustomDropdown
                      placeholder="Type Of Business"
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
                      name="lastname"
                      component="div"
                    />
                  </div>

                  <div className="form-floating form-group col-md-6">
                    <CustomDropdown
                      placeholder="Industry"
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
                      name="lastname"
                      component="div"
                    />
                  </div>
                  <div className="form-floating form-group col-md-6">
                    <Field
                      type="text"
                      className="form-control act-border-gray fs-18"
                      name="weburl"
                      id="weburl"
                      autocomplete="off"
                      placeholder=" "
                    />
                    <label htmlFor="floatingInput" className="form-label fs-20">
                      Website URL*
                    </label>
                    <ErrorMessage
                      className="error"
                      name="weburl"
                      component="div"
                    />
                  </div>
                  <div className="form-floating form-group col-md-12">
                    <Form.Group
                      className="mb-3"
                      controlId="exampleForm.ControlTextarea1"
                    >
                      <Form.Label>About Redback Networks</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={3}
                        placeholder="Enter your message here"
                      />
                    </Form.Group>

                    <ErrorMessage
                      className="error"
                      name="firstname"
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
        )}
      </Formik>
    </div>
  )
}
export default PersonalInfo
