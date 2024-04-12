import React, { useState } from 'react'
import { Card } from 'react-bootstrap'
import * as Yup from 'yup'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import { CustomDropdown } from '../../customDropdown'
import Datafetch from '../../../Onboarding/DataFetching'
import styles from '../Myaccount.module.scss'
import ImageDropZone from '../../Common/imageDropZone'

//import axios from 'axios'

const CompanyInfo = ({ companydata }: any) => {
  console.log(companydata, 'dfsfdfs')
  const { data } = Datafetch('ceo')
  const [typebusiness, setTypeBusiness] = useState([
    {
      value: companydata?.type_of_business,
      label: companydata?.type_of_business,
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
      value: companydata?.industry,
      label: companydata?.industry,
    },
  ])
  const optionlocation = [
    { value: '1', label: 'New York,NY' },
    { value: '2', label: 'Buffalo, NY' },
    { value: '3', label: 'Rochester,NY' },
    { value: '4', label: 'Yonkers,NY' },
    { value: '5', label: 'Syracuse,NY' },
    { value: '6', label: 'Albany,NY' },
  ]
  const initialValues = {
    orgName: companydata?.orgName,
    location: companydata?.location,
    url: companydata?.url,
    about: companydata?.about,
  }
  const options = [
    { value: 'Pubilc', label: 'Public' },
    { value: 'Private', label: 'Private' },
  ]
  const industryOptions = data[0]?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({
      value: el.items,
      label: el.items,
    }),
  )
  const validationSchema = Yup.object({
    orgName: Yup.string().required('Enter your organization name'),
    location: Yup.string().required('Enter your location'),
    url: Yup.string().required('Enter your company URL'),
    about: Yup.string().required('Write about you company'),
  })
  const onSubmit = (values: any) => {
    console.log(values)
    const formData = new FormData()
    // formData.append('email-id', values.email)
    // formData.append('full-name', values.labelText)
    // formData.append('message', values.message)
    // formData.append('lookingfor', values.selectedOption)
    // formData.append('company', values.company)
    console.log(formData)
    // axios.post(
    //   'https://terra-cms.irepo.in/actualized-cms/wp-json/contact-form-7/v1/contact-forms/6/feedback',
    //   formData,
    // )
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
            <h3>Company Information</h3>
            <Card.Body className="ps-0">
              <div className="myaccount_form row">
                <div className="form-floating form-group col-md-6">
                  <Field
                    type="text"
                    className="form-control act-border-gray fs-20"
                    name="orgName"
                    id="orgName"
                    autocomplete="off"
                    placeholder=" "
                  />
                  <label htmlFor="floatingInput" className="form-label fs-20">
                    Name of the organization
                  </label>
                  <ErrorMessage
                    className="error"
                    name="orgName"
                    component="div"
                  />
                </div>
                {/* <div className="form-floating form-group col-md-6">
                <Field
                  type="text"
                  className="form-control act-border-gray fs-20"
                  name="location"
                  id="location"
                  autocomplete="off"
                  placeholder=" "
                />
                <label htmlFor="floatingInput" className="form-label fs-20">
                  Location
                </label>
                <ErrorMessage
                  className="error"
                  name="location"
                  component="div"
                />
              </div> */}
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
                        options={optionlocation}
                      />
                    )}
                  />
                  <ErrorMessage
                    className="error"
                    name="location"
                    component="div"
                  />
                </div>
                <div className={`form-group col-md-6`}>
                  <Field
                    name="typeofbusiness"
                    render={({ field }: any) => (
                      <CustomDropdown
                        {...field}
                        placeholder="Type of Business"
                        className={`${styles.dropdownstyle}`}
                        values={typebusiness}
                        onChange={(selected: any) => setTypeBusiness(selected)}
                        options={options}
                      />
                    )}
                  />
                  <ErrorMessage
                    className="error"
                    name="roles"
                    component="div"
                  />
                </div>

                <div className={`form-group col-md-6`}>
                  <Field
                    name="industry"
                    render={({ field }: any) => (
                      <CustomDropdown
                        {...field}
                        placeholder="Industry"
                        className={`${styles.dropdownstyle}`}
                        values={industry}
                        onChange={(selected: any) => setIndustry(selected)}
                        options={industryOptions}
                      />
                    )}
                  />
                  <ErrorMessage
                    className="error"
                    name="roles"
                    component="div"
                  />
                </div>

                <div className="form-floating form-group col-md-6">
                  <Field
                    type="text"
                    className="form-control act-border-gray fs-20"
                    name="url"
                    id="url"
                    autocomplete="off"
                    placeholder=" "
                  />
                  <label htmlFor="floatingInput" className="form-label fs-20">
                    Website URL
                  </label>
                  <ErrorMessage className="error" name="url" component="div" />
                </div>

                <div className="form-floating form-group col-md-12">
                  <Field
                    component="textarea"
                    className={`${styles.textarea} fs-20`}
                    name="about"
                    id="about"
                    multiline
                    row={5}
                    placeholder=" "
                  />
                  <label
                    htmlFor="floatingInput"
                    className="form-label fs-20"
                    style={{ fontSize: '0.9rem' }}
                  >
                    About your company
                  </label>
                  <ErrorMessage
                    className="error"
                    name="about"
                    component="div"
                  />
                </div>
              </div>
            </Card.Body>
          </Card>
          <ImageDropZone
            image={image}
            setImage={setImage}
            title="Upload Company Logo"
          />

          <div className="col-md-12">
            <button type="submit" className="act-btn act-btn-primary">
              Save Changes
            </button>
          </div>
        </Form>
      </Formik>
    </div>
  )
}
export default CompanyInfo
