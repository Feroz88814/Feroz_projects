// import React, { useEffect } from 'react'

import { ErrorMessage, Field, Form, Formik } from 'formik'
import { useRemoveBodyBorder } from '../../Components/Common/Methods'
import * as Yup from 'yup'
import styles from '../../Onboarding/Common/StepComponent/StepsComponent.module.scss'
import styles1 from '../../Onboarding/Common/Onboarding.module.scss'
import Link from 'next/link'
import { createCompany } from '../../pages/api/companiesOnboarding'
const Commonpage = (props: any) => {
  const { data, handleSelectedvalues, customNextStep, alldata } = props
  useRemoveBodyBorder()
  console.log(alldata, 'alldata')
  return (
    <div>
      <Formik
        initialValues={{
          company_name: alldata?.company_name || '',
          company_website: alldata?.company_website || '',
        }}
        validationSchema={() => {
          return Yup.object().shape({
            company_name: Yup.string().required('Company Name is required'),
            company_website: Yup.string()
              .url('Invalid URL format')
              .required('Company Website is required'),
          })
        }}
        onSubmit={(values, { setSubmitting }) => {
          // Add your form submission logic here
          handleSelectedvalues(values)
          createCompany(values)
            .then((res: any) => {
              if (res.data.success) {
                customNextStep(2)
              }
            })
            .catch(() => alert('Error while saving data'))
          setSubmitting(false)
          //handleChange(values) // Proceed to the next step
        }}
      >
        {() => (
          <Form className="contact_form mt-0 onboardbodyContent mt-md-5">
            <div>
              <h1
                className={`${styles.act_stepsContent_heading} fw-semibold fs-32`}
              >
                {data?.onboardingOption[0]?.onboading_dropdown[0]?.items ||
                  'Loading...'}
              </h1>
              <div className="form-floating form-group act-bgtransparent my-3 me-xl-5 pe-xl-5">
                <Field
                  type="text"
                  className="form-control fs-20"
                  name="company_name"
                  id="company_name"
                  autoComplete="off"
                  placeholder=" "
                />

                <label htmlFor="floatingInput" className="form-label fs-20">
                  Company Name
                </label>
                <ErrorMessage
                  className="error"
                  name="company_name"
                  component="div"
                />
              </div>

              <h1
                className={`${styles.act_stepsContent_heading} fw-semibold fs-32`}
              >
                {data?.onboardingOption[0]?.onboading_dropdown[1]?.items ||
                  'Loading...'}
              </h1>
              <div className="form-floating form-group act-bgtransparent my-3 me-xl-5 pe-xl-5">
                <Field
                  type="text"
                  className="form-control fs-20"
                  name="company_website"
                  id="company_website"
                  autoComplete="off"
                  placeholder=" "
                />
                <label htmlFor="floatingInput" className="form-label fs-20">
                  Company Website
                </label>
                <ErrorMessage
                  className="error"
                  name="company_website"
                  component="div"
                />
              </div>
            </div>

            <div className={`${styles1.act_stepsFooter} justify-content-end`}>
              <button
                type="submit"
                className={`${styles1.act_stepNext} act-btn act-btn-primary fs-16 mt-0`}
              >
                Continue
              </button>
              <p className="fs-18">
                Not sure how Actualized works?{' '}
                <Link
                  className="act-link act-link--pri text-capitalize"
                  href={'/'}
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
