import React, {
  useState,
  useEffect,
  useRef,
  KeyboardEvent,
  BaseSyntheticEvent,
} from 'react'
import * as Yup from 'yup'
import { useRouter } from 'next/router'
import { ErrorMessage, Field, Form, Formik } from 'formik'
 import styles1 from "../../pages/registration/rightContent/right.module.scss";
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import Leftvideo from '../../Onboarding/Common/leftVideo'
import Link from 'next/link'
import StepComponent from '../../Onboarding/Common/StepComponent'
import { registerAccount, verifyOTP, resendOTP } from '../api/onboarding'
import BackIcon from '../../Components/Common/BackIcon'
import { showToast } from '../../Components/Common/Methods'
import RightContent from './rightContent'

interface RegistrationFormValues {
  otp: any
  email: string
}

const Registration = () => {
  const router = useRouter()
  const tempUserId = router?.query?.uId
  const alldata = router.query.data ? JSON.parse(router.query.data as any) : ''
  const userType = router?.query?.userType

  const [currentStep, setCurrentStep] = useState(1)
  const [isVideoSmall, setIsVideoSmall] = React.useState(false)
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
  const [showErrorMsg, setshowErrorMsg] = useState('')
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  React.useEffect(() => {
    // if (!router.query.data && !router?.query?.uId && !router?.query?.userType) {
    //   router.push('/onboarding')
    // }
    inputRefs.current[0]?.focus()
  }, [])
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
  // const resetInputs = () => {
  //   setArrayValue(['', '', '', ''])
  //   setMaskedValue(['', '', '', ''])
  //   inputRefs.current[0]?.focus()
  // }

  useEffect(() => {
    const body = document.body
    if (body) {
      body.classList.add('removeframeborder')
      return () => {
        body.classList.remove('removeframeborder')
      }
    }
  }, [])

  const handleContinue = (values: RegistrationFormValues) => {
    if (currentStep === 1) {
      registerAccount({ email: values.email }).then((res: any) => {
        if (res.data.success) {
          setUserToken(res.data?.token)
          setSubmittedEmail(values.email)
          setCurrentStep(2)
        } else {
          setshowErrorMsg(res?.data?.message)
          // alert(`Error: ${res?.data?.message}`)
        }
      })
    } else if (currentStep === 2) {
      const otpValues = arrayValue
      verifyOTP({ token: userToken, otp: otpValues.join('') }).then(
        (res: any) => {
          if (res?.data?.success) {
            router.push(
              {
                pathname: `/registration/createPassword`,
                query: { email: submittedEmail, userType },
              },
              `/registration/createPassword`,
            )
          } else {
            setshowError(true)
            setshowErrorMsg(res?.data?.message)
            // alert(`Error: ${res?.data?.message}`)
          }
        },
      )
    }
  }

  const handleResentOTP = () => {
    setArrayValue(['', '', '', '', '', ''])
    resendOTP({ token: userToken }).then((res: any) => {
      if (res.data.success) {
        showToast(`Success: ${res?.data?.message}`, 'success')
        setshowError(false)
      } else {
        showToast(`Error: ${res?.data?.message}`, 'error')
        setshowError(false)
      }
    })
  }
  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    } else {
      //router.push('/onboarding')
      router.push(
        {
          pathname: `/onboarding/${router.query?.userType}`,
          query: { tempId: tempUserId, data: JSON.stringify(alldata) },
        },
        `/onboarding/${router.query?.userType}`,
      )
    }
  }

  useEffect(() => {
    if (router.query?.userType === undefined) {
      router.push('/onboarding')
    }
  }, [router])
  React.useEffect(() => {
    if (currentStep === 1) {
      setIsVideoSmall(true)
    } else {
      setIsVideoSmall(false)
    }
  }, [currentStep])
  return (
    <div
      className={`${styles.act_gridsplit} ${
        isVideoSmall ? styles['split-small'] : ''
      }`}
    >
      <Leftvideo />
      <div
        className={`${styles.act_onboardContent} ${styles.act_onboardContent__steps} position-relative`}
      >
        <div className={`${styles.act_stepscontainer} mt-0`}>
          <div className="d-flex justify-content-between align-items-center">
            <div className={styles.act_backBtn} onClick={handlePrevStep}>
              <BackIcon />
            </div>
          </div>
          {/* Main content */}
          <div className={`${styles1.act_stepsgrid} `}>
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
                        Unlock personalized market insights and job access
                        securely.{' '}
                      </p>
                    </div>

                    {currentStep === 1 && (
                      <>
                        <div className="mb-3">
                          <h3 className="h3 act-textgradient--sec">
                            Please share your email address
                          </h3>
                          <p className="fs-20 fw-medium">
                            We recommend using your personal email address. Look
                            out for a verification link.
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
                            <label
                              htmlFor="floatingInput"
                              className="form-label fs-20"
                            >
                              Email Address*
                            </label>
                            <ErrorMessage
                              className="error"
                              name="email"
                              component="div"
                            />
                          </div>
                          {showErrorMsg && (
                            <div style={{ color: 'red' }}>
                              <div>{showErrorMsg}</div>
                            </div>
                          )}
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
                          {arrayValue.map(
                            (value: string | number, index: number) => (
                              <input
                                key={`index-${index}`}
                                ref={(el) =>
                                  el && (inputRefs.current[index] = el)
                                }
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
                            ),
                          )}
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
                  <div
                    className={`${styles.act_stepsFooter} justify-content-end`}
                  >
                    <button
                      type="submit"
                      className={`${styles.act_stepNext} act-btn act-btn-primary fs-16 mt-0`}
                    >
                      Continue
                    </button>
                    <p className="fs-18">
                      Actualized is currently available exclusively to
                      executives based in the US
                    </p>
                    <p className="fs-18">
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
            {currentStep === 1 && <RightContent />}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Registration
