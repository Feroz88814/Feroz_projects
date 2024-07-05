import React, { useState } from 'react'
import * as Yup from 'yup'
import { useRouter } from 'next/router'
import { ErrorMessage, Field, Form, Formik } from 'formik'
// import styles from '../../Onboarding/Common/Onboarding.module.scss'
import { showToast, useRemoveBodyBorder } from '../../Components/Common/Methods'
import StepComponent from '../../Onboarding/Common/StepComponent'
import { registerAccount, verifyOTP } from '../../pages/api/onboarding'
import { resendOTP } from '../../pages/api/companiesOnboarding'
interface RegistrationFormValues {
  otp: any
  email: string
}

const Registration = () => {
  useRemoveBodyBorder()
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [submittedEmail, setSubmittedEmail] = useState('')
  const [userToken, setUserToken] = useState(null)

  const handleContinue = (values: RegistrationFormValues) => {
    if (currentStep === 1) {
      registerAccount({ email: values.email }).then((res: any) => {
        if (res.data.success) {
          setUserToken(res.data?.token)
          setSubmittedEmail(values.email)
          setCurrentStep(2)
        } else {
          console.log(res?.data?.message, 'Error')
        }
      })
    } else if (currentStep === 2) {
      const otpValues = values?.otp
      verifyOTP({ token: userToken, otp: otpValues.join('') }).then(
        (res: any) => {
          if (res?.data?.success) {
            router.push(
              {
                pathname: `/registration/createPassword`,
                query: { email: submittedEmail },
              },
              `/registration/createPassword`,
            )
          } else {
            console.log(res?.data?.message, 'Error')
            router.push(
              {
                pathname: `/registration/createPassword`,
                query: { email: submittedEmail },
              },
              `/registration/createPassword`,
            )
          }
        },
      )
    } else {
      router.push('/registration/createPassword')
    }
  }

  const handleOtpInput = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number,
  ) => {
    const inputValue = e.target.value
    // formik.setFieldValue(`otp[${index}]`, inputValue);

    // Move to the next input field
    if (inputValue !== '' && index < 5) {
      const nextInput = document.getElementById(
        `otp[${index + 1}]`,
      ) as HTMLInputElement
      if (nextInput) {
        nextInput.focus()
      }
    }
  }
  const handleResentOTP = () => {
    Array(['', '', '', '', '', ''])
    resendOTP({ token: userToken }).then((res: any) => {
      if (res.data.success) {
        showToast(`Success: ${res?.data?.message}`, 'success')
      } else {
        showToast(`Error: ${res?.data?.message}`, 'error')
      }
    })
  }

  return (
    <div>
      <Formik
        initialValues={{ email: '', otp: '' }}
        validationSchema={
          currentStep === 1
            ? Yup.object({
              email: Yup.string()
                .matches(
                  /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}$/,
                  'Invalid email address',
                )
                .required('Enter your email address'),
            })
            : currentStep === 2
              ? Yup.object({
                otp: Yup.array()
                  .of(Yup.string().required('Invalid OTP'))
                  .required('OTP is required'),
              })
              : null
        }
        // onSubmit={handleContinue}
        onSubmit={(values) => {
          console.log(values)
          handleContinue(values) // Proceed to the next step
        }}
      >
        {({ setFieldValue }) => (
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

              <div>
                <h3 className="h3 act-textgradient--sec mb-3">
                  Please enter your codes
                </h3>
                <p className="fs-14 txt-gray-60">
                  Please enter the codes sent to {submittedEmail}
                </p>
                <div className="act-otp-inputgroup my-2">
                  {Array.from({ length: 6 }).map((_, index) => (
                    <div key={index}>
                      <Field
                        type="number"
                        className="form-control border-bottom-0 act-otpinput"
                        name={`otp[${index}]`}
                        id={`otp[${index}]`}
                        maxLength="1"
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                          handleOtpInput(e, index)
                          setFieldValue(`otp[${index}]`, e.target.value)
                        }}
                      />
                      <ErrorMessage
                        className="error"
                        name={`otp[${index}]`}
                        component="div"
                      />
                    </div>
                  ))}
                </div>
                <button
                  type='button'
                  className="act-link act-link--pri p-0 pt-3 d-inline-block btn btn-link"
                  onClick={handleResentOTP}
                >
                  Resend Code
                </button>
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  )
}

export default Registration
