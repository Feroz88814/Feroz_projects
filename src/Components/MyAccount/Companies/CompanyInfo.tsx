import React, { useEffect, useState } from 'react'
import { Card } from 'react-bootstrap'
import * as Yup from 'yup'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import { CustomDropdown } from '../../customDropdown'
import Datafetch from '../../../Onboarding/DataFetching'
import styles from '../Myaccount.module.scss'
import ImageDropZone from '../../Common/imageDropZone'
import { searchCompanyLocationData, updateMycompany } from '../../../pages/api/companiesLite'
import { showToast } from '../../Common/Methods'
import { getUserdetails } from '../../../pages/api/companiesOnboarding'

//import axios from 'axios'

const CompanyInfo = ({ companydata }: any) => {
  console.log('raj', companydata)
  const [image, setImage] = useState<any>()
  const { data } = Datafetch('ceo')
  const [typebusiness, setTypeBusiness] = useState([
    {
      value: companydata?.type_of_business,
      label: companydata?.type_of_business,
    },
  ])

  const [industry, setIndustry] = useState([
    {
      value: companydata?.industry,
      label: companydata?.industry,
    },
  ])
  const [location, setLocation] = useState<any>([
    {
      value: companydata?.location,
      label: companydata?.location,
    },
  ])
  const initialValues = {
    company_name: companydata?.orgName,
    location: companydata?.location,
    company_type: companydata?.type_of_business,
    industry_group: companydata?.industry_group,
    website_url: companydata?.url,
    about_redback_networks: companydata?.about,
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
    company_name: Yup.string().required('Enter your organization name'),
    website_url: Yup.string().required('Enter your company URL'),
    about_redback_networks: Yup.string().required('Write about you company'),
  })
  const onSubmit = (values: any) => {
    const reqBody = {
      ...values,
      location: location?.[0]?.value,
      industry_group: industry?.[0]?.value,
      company_logo: image,
    }
    updateMycompany(reqBody).then((res: any) => {
      if (res?.data.success) {
        getUserdetails()
        showToast('Profile updated successfully', 'success')
      } else {
        showToast('Something went wrong, please try again later')
      }
    })
  }
  const [locationData, setLocationData] = useState<any>()
  useEffect(() => {

    searchCompanyLocationData().then((res: any) => {
      if (res?.data.success) {
        setLocationData(res.data.data);
      } else {
        console.log("Failed to fetch company data");
      }
    });
  }, [])
  console.log(locationData, "locationData")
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
            <Card.Body className="px-0">
              <div className="myaccount_form row">
                <div className="form-floating form-group col-md-6">
                  <Field
                    type="text"
                    className="form-control act-border-gray fs-20"
                    name="company_name"
                    id="company_name"
                    autocomplete="off"
                    placeholder=" "
                  />
                  <label htmlFor="floatingInput" className="form-label fs-20">
                    Name of the organization
                  </label>
                  <ErrorMessage
                    className="error"
                    name="company_name"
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
                        onChange={(selected: any) => setLocation(selected[0]?.value)}
                        options={locationData && locationData.map((location: any) => ({
                          label: location.state,
                          value: location.state
                        }))}
                        labelShow
                      />
                      // <Field
                      //   type="text"
                      //   className="form-control act-border-gray fs-20"
                      //   name="location"
                      //   id="location"
                      //   autocomplete="off"
                      //   placeholder=" "
                      // />
                    )}
                  />
                  {/* <label htmlFor="floatingInput" className="form-label fs-20">
                    Location
                  </label> */}
                  <ErrorMessage
                    className="error"
                    name="location"
                    component="div"
                  />
                </div>
                <div className={`form-group col-md-6`}>
                  <Field
                    name="company_type"
                    render={({ field }: any) => (
                      <CustomDropdown
                        {...field}
                        placeholder="Type of Business"
                        className={`${styles.dropdownstyle}`}
                        values={typebusiness}
                        onChange={(selected: any) => setTypeBusiness(selected)}
                        options={options}
                        labelShow
                      />
                    )}
                  />
                  <ErrorMessage
                    className="error"
                    name="company_type"
                    component="div"
                  />
                </div>

                <div className={`form-group col-md-6`}>
                  <Field
                    name="industry_group"
                    render={({ field }: any) => (
                      <CustomDropdown
                        {...field}
                        placeholder="Industry"
                        className={`${styles.dropdownstyle}`}
                        values={industry}
                        onChange={(selected: any) => setIndustry(selected)}
                        options={industryOptions}
                        labelShow

                      />
                    )}
                  />
                  <ErrorMessage
                    className="error"
                    name="industry_group"
                    component="div"
                  />
                </div>

                <div className="form-floating form-group col-md-6">
                  <Field
                    type="text"
                    className="form-control act-border-gray fs-20"
                    name="website_url"
                    id="website_url"
                    autocomplete="off"
                    placeholder=" "
                  />
                  <label htmlFor="floatingInput" className="form-label fs-20">
                    Website URL
                  </label>
                  <ErrorMessage
                    className="error"
                    name="website_url"
                    component="div"
                  />
                </div>

                <div className="form-floating form-group col-md-12">
                  <Field
                    component="textarea"
                    className={`${styles.textarea} fs-20`}
                    name="about_redback_networks"
                    id="about_redback_networks"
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
                    name="about_redback_networks"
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

          <div className="my-3">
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
