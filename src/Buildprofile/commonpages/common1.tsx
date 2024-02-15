// import React, { useEffect } from 'react'

import { ErrorMessage, Field, Form, Formik } from 'formik'
import { useRemoveBodyBorder } from '../../Components/Common/Methods'
import styles from '../../Onboarding/Common/StepComponent/StepsComponent.module.scss'
const Commonpage = (props: any) => {
  const { data } = props
  useRemoveBodyBorder()
  console.log('--common--', data?.onboardingOption[0]?.onboading_dropdown)
  return (
    <div>
      <Formik
        initialValues={{ email: '', labelTexts: [''] }}
        // validationSchema={
        //   currentStep === 1
        //     ? Yup.object({
        //         email: Yup.string()
        //           .matches(
        //             /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}$/,
        //             'Invalid email address',
        //           )
        //           .required('Enter your email address'),
        //       })
        //     : null

        // }
        // onSubmit={handleContinue}
        onSubmit={(values) => {
          console.log(values)
          // handleContinue(values) // Proceed to the next step
        }}
      >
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
                type="company_name"
                className="form-control fs-20"
                name="company_name"
                id="company_name"
                autoComplete="off"
                placeholder=" "
              />

              <label htmlFor="floatingInput" className="form-label fs-20">
                Company Name
              </label>
              <ErrorMessage className="error" name="email" component="div" />
            </div>

            <h1
              className={`${styles.act_stepsContent_heading} fw-semibold fs-32`}
            >
              {data?.onboardingOption[0]?.onboading_dropdown[1]?.items ||
                'Loading...'}
            </h1>
            <div className="form-floating form-group act-bgtransparent my-3 me-xl-5 pe-xl-5">
              <Field
                type="company_website"
                className="form-control fs-20"
                name="company_website"
                id="company_website"
                autoComplete="off"
                placeholder=" "
              />
              <label htmlFor="floatingInput" className="form-label fs-20">
                Company Website
              </label>
              <ErrorMessage className="error" name="email" component="div" />
            </div>
          </div>
        </Form>
      </Formik>
    </div>
  )
}

export default Commonpage
