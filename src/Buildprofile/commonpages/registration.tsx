import React, { useState, useEffect } from 'react'
import * as Yup from 'yup'
import { useRouter } from 'next/router'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import StepComponent from '../../Onboarding/Common/StepComponent'
import { registerAccount, verifyOTP } from '../../pages/api/onboarding'
interface RegistrationFormValues {
  otp: any
  email: string
}

const Registration = () => {
  useEffect(() => {
    const body = document.body
    if (body) {
      body.classList.add('removeframeborder')
      return () => {
        body.classList.remove('removeframeborder')
      }
    }
  }, [])
  const router = useRouter()

  const [submittedEmail, setSubmittedEmail] = useState('')
  const [userToken, setUserToken] = useState(null)

  const handleContinue = (values: RegistrationFormValues) => {
    registerAccount({ email: values.email }).then((res: any) => {
      if (res.data.success) {
        setUserToken(res.data?.token)
      } else {
        console.log(res?.data?.message, 'Error')
      }
    })
  }

  return (
    <div>
      <Formik
        initialValues={{ email: '', otp: '' }}
        validationSchema={Yup.object({
          email: Yup.string()
            .matches(
              /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}$/,
              'Invalid email address',
            )
            .required('Enter your email address'),
        })}
        // onSubmit={handleContinue}
        onSubmit={(values) => {
          console.log(values)
          handleContinue(values) // Proceed to the next step
        }}
      >
        <Form className="contact_form mt-0 onboardbodyContent mt-md-5">
          <div className="act-formcontent-group">
            <StepComponent heading="Secured environment ahead" />
            <div>
              <h3 className="h3 act-textgradient--sec">
                Your data is yours alone.
              </h3>
              <p className="fs-20 fw-medium">
                Unlock personalized market insights and job access securely.{' '}
              </p>
            </div>

            <>
              <div className="mb-3">
                <h3 className="h3 act-textgradient--sec">
                  Please share your email address
                </h3>
                <p className="fs-20 fw-medium">
                  We recommend using your personal email address. Look out for a
                  verification link.
                </p>

                <div className="form-floating form-group act-bgtransparent my-3 me-xl-5 pe-xl-5">
                  <Field
                    type="email"
                    className="form-control fs-20"
                    name="email"
                    id="email"
                    autoComplete="off"
                    placeholder=" "
                  />
                  <label htmlFor="floatingInput" className="form-label fs-20">
                    Email Address
                  </label>
                  <ErrorMessage
                    className="error"
                    name="email"
                    component="div"
                  />
                </div>
              </div>
            </>
          </div>
        </Form>
      </Formik>
    </div>
  )
}

export default Registration
