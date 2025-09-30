import React, { useEffect, useState } from 'react'
import { ErrorMessage, Field, Form, Formik, useFormikContext } from 'formik'
import { showToast, useRemoveBodyBorder } from '../../Components/Common/Methods'
import * as Yup from 'yup'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import Link from 'next/link'
import { createCompany } from '../../pages/api/companiesOnboarding'
import DynamicCompanies from '../../Components/DynamicCompanies'
import { useDispatch } from 'react-redux'
import { setTitle } from '../../stores/slices/buildprofileSlice'
import WarningSign from '../../Components/Common/WarningSign'

const WebsiteLabel: React.FC = () => {
  const { errors, touched } = useFormikContext<any>()

  const showFormatHint =
    touched.website_url && errors.website_url === 'Invalid URL format'

  return (
    <label htmlFor="website_url" className="form-label fs-20">
      Company Website{' '}
      {showFormatHint && (
        <span className="text-muted">(valid format: https://example.com)</span>
      )}
    </label>
  )
}
const Commonpage = (props: any) => {
  const { data, handleSelectedvalues, customNextStep, alldata } = props
  useRemoveBodyBorder()

  const [companyName, setCompanyName] = useState<any>()
  const dispatch = useDispatch()

  useEffect(() => {
    if (data?.onboardingOption?.[0]?.onboading_dropdown?.[0]?.items) {
      dispatch(setTitle(data.onboardingOption[0].onboading_dropdown[0].items))
    }
  }, [data, dispatch])
  return (
    <div>
      <Formik
        initialValues={{
          company_name: alldata?.company_name || '',
          website_url: alldata?.website_url || '',
        }}
        // validationSchema={() => {
        //   return Yup.object().shape({
        //     company_name: Yup.string().required('Company Name is required'),
        //     website_url: Yup.string()
        //       .url('Invalid URL format')
        //       .required('Company Website is required'),
        //   })
        // }}
        validationSchema={Yup.object().shape({
          company_name: Yup.string().required('Company Name is required'),
          website_url: Yup.string()
            .matches(
              /^((ftp|http|https):\/\/)?(www.)?(?!.*(ftp|http|https|www.))[a-zA-Z0-9_-]+(\.[a-zA-Z]+)+((\/)[\w#]+)*(\/\w+\?[a-zA-Z0-9_]+=\w+(&[a-zA-Z0-9_]+=\w+)*)?$/gm,
              'Invalid URL format',
            )
            .required('Company Website is required'),
        })}
        onSubmit={(values, { setSubmitting }) => {
          // Add your form submission logic here
          handleSelectedvalues(values)
          createCompany(values)
            .then((res: any) => {
              if (res.data.success) {
                customNextStep(2)
              } else showToast(res.data.message)
            })
            .catch(() => showToast('Error while saving data'))
          setSubmitting(false)
          //handleChange(values) // Proceed to the next step
        }}
      >
        {({ setFieldValue }) => (
          <Form className="contact_form mt-0 onboardbodyContent ">
            <div className={styles.act_stepsContent}>
              <h1
                className={`${styles.act_stepsContent_heading}  fw-semibold fs-32`}
              >
                {data?.onboardingOption[0]?.onboading_dropdown[0]?.items ||
                  'Loading...'}
              </h1>
              <div className="form-floating form-group act-bgtransparent my-1 my-lg-3 me-xl-5">
                <DynamicCompanies
                  values={companyName}
                  setValues={setCompanyName}
                  onChange={(selected: any) => {
                    setCompanyName(selected)
                    setFieldValue('company_name', selected[0]?.value)
                  }}
                />
                <ErrorMessage
                  className="error"
                  name="company_name"
                  component="div"
                />
              </div>

              <h1 className={` fw-semibold fs-32 mt-1 mt-lg-4`}>
                {data?.onboardingOption[0]?.onboading_dropdown[1]?.items ||
                  'Loading...'}
              </h1>
              <div className="form-floating form-group act-bgtransparent my-1 my-lg-3 me-xl-5">
                <Field
                  type="text"
                  className="form-control fs-20"
                  name="website_url"
                  id="website_url"
                  autoComplete="off"
                  placeholder=" "
                />
                <div className="position-absolute top-50 end-0 translate-middle-y">
                  <WarningSign message="e.g., https://example.com" placement='top'/>
                </div>
                {/* <label htmlFor="floatingInput" className="form-label fs-20">
                  Company Website
                </label> */}
                <WebsiteLabel/>

                <ErrorMessage
                  className="error"
                  name="website_url"
                  component="div"
                />
              </div>
            </div>

            <div className={`${styles.act_stepsFooter} `}>
              <button
                type="submit"
                className={`${styles.act_stepNext} act-btn act-btn-primary fs-16 mt-0`}
              >
                Continue
              </button>
              <p className={`${styles.act_usbased} fs-18`}>
                Actualized is currently available exclusively to companies based
                in the US
              </p>
              <p className="fs-18 mt-3">
                Not sure how Actualized works?{' '}
                <Link
                  className="act-link act-link--pri text-capitalize"
                  href={'/contact'}
                >
                  {' '}
                  Explore here
                </Link>
              </p>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  )
}

export default Commonpage
