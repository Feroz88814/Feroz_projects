import React, {
  useState,
  useRef,
  KeyboardEvent,
  BaseSyntheticEvent,
} from 'react'
import * as Yup from 'yup'
//import { useRouter } from 'next/router'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import Link from 'next/link'
import StepComponent from '../../Onboarding/Common/StepComponent'
import { showToast, useRemoveBodyBorder } from '../../Components/Common/Methods'
 import styles1 from "../../pages/registration/rightContent/right.module.scss";
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import { setIsVideoSmall } from '../../stores/slices/videoSlice'
import {
  createCompany,
  otpVerify,
  resendOTP,
} from '../../pages/api/companiesOnboarding'
import { useDispatch } from 'react-redux'
import { setTitle } from '../../stores/slices/buildprofileSlice'
import RightContent from '../../pages/registration/rightContent'
interface RegistrationFormValues {
  otp: any
  email: string
}

const Registration = (props: any) => {
  const { customNextStep, email, companyType } = props
  useRemoveBodyBorder()
  //const router = useRouter()
  const dispatch = useDispatch()
  const [currentStep, setCurrentStep] = useState(1)
  const [submittedEmail, setSubmittedEmail] = useState('')
  const [userToken, setUserToken] = useState(null)
  //OTP
  const [arrayValue, setArrayValue] = useState<(string | number)[]>([
    '',
    '',
    '',
    '',
    '',
    '',
  ])
  const [showError, setshowError] = useState(false)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  React.useEffect(() => {
    if (!companyType) {
      customNextStep(3, '')
    } else {
      customNextStep(4, '')
    }
    inputRefs.current[0]?.focus()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  React.useEffect(() => {
    if (currentStep === 1) {
      dispatch(setIsVideoSmall(true))
    } else {
      dispatch(setIsVideoSmall(false))
    }
  }, [dispatch, currentStep])
  const onPaste = (e: React.ClipboardEvent, index: number) => {
    e.preventDefault()
    const paste = e.clipboardData.getData('text/plain').split('')
    if (paste.every((item) => !isNaN(Number(item)))) {
      let newInputValue = [...arrayValue]
      for (let i = 0; i < paste.length; i++) {
        if (index + i < arrayValue.length) {
          newInputValue[index + i] = paste[i]
        }
      }
      setArrayValue(newInputValue)
    }
  }

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    const keyCode = parseInt(e.key)
    if (
      e.key !== 'Backspace' &&
      e.key !== 'Delete' &&
      e.key !== 'Tab' &&
      !(e.metaKey && e.key === 'v') &&
      !(keyCode >= 0 && keyCode <= 9)
    ) {
      e.preventDefault()
      arrayValue.join('').length === 6
        ? setshowError(false)
        : setshowError(true)
    }
  }

  const onChange = (e: BaseSyntheticEvent, index: number) => {
    const input = e.target.value

    if (!isNaN(input)) {
      setArrayValue((preValue: (string | number)[]) => {
        const newArray = [...preValue]
        newArray[index] = input
        return newArray
      })
      if (input !== '' && index < arrayValue.length - 1) {
        inputRefs.current[index + 1]?.focus()
      }
    }
  }

  const onKeyUp = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' || e.key === 'Delete') {
      setArrayValue((prevValue: (string | number)[]) => {
        const newArray = [...prevValue]
        newArray[index] = ''
        return newArray
      })
      if (index > 0) {
        inputRefs.current[index - 1]?.focus()
      }
    }
  }

  const handleContinue = (values: RegistrationFormValues) => {
    if (currentStep === 1) {
      createCompany({ owner_email: values.email }).then((res: any) => {
        if (res.data.success) {
          setUserToken(res.data?.token)
          setSubmittedEmail(values.email)
          setCurrentStep(2)
          dispatch(setTitle('Registration'))
        } else showToast(res.data.message)
        // else {
        //   alert(`Error: ${res?.data?.message}`)
        // }
      })
    } else if (currentStep === 2) {
      const otpValues = arrayValue
      // Temp move customNextStep(6, submittedEmail)
      otpVerify({ token: userToken, otp: otpValues.join('') }).then(
        (res: any) => {
          if (res?.data?.success) {
            companyType
              ? customNextStep(6, submittedEmail)
              : customNextStep(5, submittedEmail)
            dispatch(setTitle('Verify OTP'))
          } else {
            // alert(`Error: ${res?.data?.message}`)
            setshowError(true)
          }
        },
      )
    }
  }

  const handleResentOTP = () => {
    setshowError(false)
    setArrayValue(['', '', '', '', '', ''])
    resendOTP({ token: userToken }).then((res: any) => {
      if (res.data.success) {
        showToast(`Success: ${res?.data?.message}`, 'success')
        setshowError(false)
        dispatch(setTitle('Resend OTP'))
      } else {
        showToast(`Error: ${res?.data?.message}`, 'error')
        setshowError(false)
      }
    })
  }

  return (
    <div className={`${styles1.act_stepsgrid} `}>
      <Formik
        initialValues={{ email: '', otp: '' }}
        validationSchema={
          currentStep === 3 || companyType
            ? Yup.object({
                email: Yup.string()
                  .matches(
                    /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}$/,
                    'Invalid email address',
                  )
                  .required('Enter your email address'),
              })
            : null
        }
        onSubmit={(values) => {
          if (currentStep !== 2) {
            handleContinue(values) // Proceed to the next step
          } else {
            if (arrayValue.join('').length === 6) {
              setshowError(false)
              handleContinue(values) // Proceed to the next step
            } else {
              setshowError(true)
            }
          }
        }}
      >
        {() => (
          <Form className="contact_form mt-0">
            <div className="act-formcontent-group">
              <StepComponent heading="Secured environment ahead" />
              <div>
                <h3 className="h3 act-textgradient--sec">
                  Your data is your’s alone.
                </h3>
                <p className="fs-20 fw-medium">
                  Securely acquire talent and benchmark your team.
                </p>
              </div>

              {currentStep === 1 && (
                <>
                  <div className="mb-3">
                    <h3 className="h3 act-textgradient--sec">
                      Please share your email address
                    </h3>
                    <p className="fs-20 fw-medium">
                      We recommend using your business email address. Look out
                      for a verification link.
                    </p>

                    <div className="form-floating form-group act-bgtransparent my-3 me-xl-5 pe-xl-5">
                      <Field
                        type="email"
                        className="form-control fs-20"
                        name="email"
                        id="email"
                        default={email}
                        autoComplete="off"
                        placeholder=" "
                      />
                      <label
                        htmlFor="floatingInput"
                        className="form-label fs-20"
                      >
                        Email Address
                        <sup
                          style={{
                            color: '#2E2E32',
                            fontWeight: '500',
                            fontSize: '20px',
                            top: '0px',
                          }}
                        >
                          *
                        </sup>
                      </label>
                      <ErrorMessage
                        className="error"
                        name="email"
                        component="div"
                      />
                    </div>
                  </div>
                </>
              )}

              {currentStep === 2 && (
                <div>
                  <h3 className="h3 act-textgradient--sec mb-3">
                    Please enter your code
                  </h3>
                  <p className="fs-14 txt-gray-60">
                    Please enter the codes sent to {submittedEmail}
                  </p>
                  <div className="act-otp-inputgroup my-2">
                    {arrayValue.map((value: string | number, index: number) => (
                      <input
                        key={`index-${index}`}
                        ref={(el) => el && (inputRefs.current[index] = el)}
                        inputMode="numeric"
                        maxLength={1}
                        name="otp"
                        type="text"
                        value={String(value)}
                        onChange={(e) => onChange(e, index)}
                        onKeyUp={(e) => onKeyUp(e, index)}
                        onKeyDown={(e) => onKeyDown(e)}
                        onPaste={(e) => onPaste(e, index)}
                        className="form-control border-bottom-0 act-otpinput"
                        autoComplete="off"
                        accessKey={String(index)}
                      />
                    ))}
                  </div>
                  {showError && (
                    <div style={{ color: 'red' }}>
                      <div>Invalid OTP</div>
                    </div>
                  )}
                  <button
                    type="button"
                    className="act-link act-link--pri p-0 pt-3 d-inline-block btn btn-link"
                    onClick={handleResentOTP}
                  >
                    Resend Code
                  </button>
                </div>
              )}
            </div>

            {/* Footer content */}
            <div className={`${styles.act_stepsFooter} justify-content-end`}>
              <button
                type="submit"
                className={`${styles.act_stepNext} act-btn act-btn-primary fs-16 mt-0`}
              >
                Continue
              </button>

              <p className="fs-18 mt-3">
                <p className={`${styles.act_usbased} fs-18 mb-3`}>
                  Actualized is currently available exclusively to companies
                  based in the US
                </p>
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
      {currentStep == 1 && <RightContent />}
    </div>
  )
}

export default Registration
