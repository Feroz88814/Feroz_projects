import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import Image from 'next/image'
import { Field, Form, Formik } from 'formik'
import styles from '../../../Onboarding/Common/Onboarding.module.scss'
import Leftvideo from '../../../Onboarding/Common/leftVideo'
import StepComponent from '../../../Onboarding/Common/StepComponent'
import Link from 'next/link'
import eyeOpen from '../../../../public/images/svg/password/eye.svg'
import eyeClose from '../../../../public/images/svg/password/closeEye.svg'
import checkIocn from '../../../../public/images/svg/password/check.svg'
import uncheckIocn from '../../../../public/images/svg/password/invaild.svg'
import { createPassword } from '../../api/onboarding'
import {
  showToast,
  useRemoveBodyBorder,
} from '../../../Components/Common/Methods'
import Brandlogo from '../../../../public/images/svg/mobile-logo.svg'
// import BackIcon from '../../../Components/Common/BackIcon'
// import UserProfile from '../../../Components/Common/UserProfile'

interface FormValues {
  password: string
}

const CreatePassword = () => {
  const [showPassword, setShowPassword] = useState(false)
  const router = useRouter()
  const emailId = router?.query?.email
  const userType = router?.query?.userType
  useRemoveBodyBorder()

  useEffect(() => {
    if (!emailId) {
      router.push('/onboarding')
    }
  }, [emailId])

  const togglePasswordVisibility = () => {
    setShowPassword((prevShowPassword) => !prevShowPassword)
  }

  const initialValues: FormValues = {
    password: '',
  }

  const validatePassword = (value: string) => {
    const errors: string[] = []

    if (!/[a-z]/.test(value)) {
      errors.push('must contain at least one lowercase letter')
    }

    if (!/[A-Z]/.test(value)) {
      errors.push('must contain at least one uppercase letter')
    }

    if (!/\d/.test(value)) {
      errors.push('must contain at least one number')
    }

    if (value.length < 8) {
      errors.push('must be at least 8 characters long')
    }

    const validCriteria: { criterion: string; valid: boolean }[] = [
      { criterion: 'Lowercase characters', valid: /[a-z]/.test(value) },
      { criterion: 'Uppercase characters', valid: /[A-Z]/.test(value) },
      { criterion: 'Numbers', valid: /\d/.test(value) },
      { criterion: '8 characters minimum', valid: value.length >= 8 },
    ]

    return { errors, validCriteria }
  }

  const handleSubmit = (values: FormValues) => {
    const reqBody = {
      email: emailId,
      password: values.password,
    }
    createPassword(reqBody)
      .then((res: any) => {
        if (res.data.success) {
          router.push(
            {
              pathname: `/registration/createAccount`,
              query: { userType: userType },
            },
            `/registration/createAccount`,
          )
        } else {
          showToast(`Error: ${res?.data?.message}`)
        }
      })
      .catch((error) => console.log('error', error))
  }

  // const handlePrevStep = () => {
  //   router.push('/onboarding')
  // }

  return (
    <div className={`${styles.act_gridsplit} act-createpassword`}>
      <Leftvideo />

      <Formik
        initialValues={initialValues}
        onSubmit={(values) => {
          handleSubmit(values) // Proceed to the next step
        }}
      >
        {({ values, touched }) => {
          const { errors, validCriteria } = validatePassword(values.password)
          return (
            <Form>
              <div className={`onboardContentbetween1`}>
                <div
                  className={`${styles.act_onboardContent} onboardContentbetween h-100`}
                >
                  {/* <div className='act-back-btn-abs'>
                    <div
                      className={styles.act_backBtn}
                      onClick={handlePrevStep}
                    >
                      <BackIcon />
                    </div>
                    <UserProfile />
                  </div> */}
                  {/* only mobile */}
                  <div className={`${styles.act_mobileLogo} act-mob-logabs`}>
                    <Image src={Brandlogo} alt="brand logo" />
                  </div>
                  <div className="act-createpassword__body">
                    <StepComponent
                      heading="Your email is verified!"
                      description="Create a password"
                    />
                    <div className="form-floating form-group act-bgtransparent my-3 act-inpumax500">
                      <Field
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        className="form-control pl-0"
                        validate={(value: string) => {
                          validatePassword(value).errors
                        }}
                        //validate={true}
                        id="password"
                        autoComplete="off"
                        placeholder=" "
                      />
                      <label
                        htmlFor="floatingInput"
                        className="form-label fs-20"
                      >
                        Enter Password*
                      </label>

                      {/* password visibility */}
                      <div className="act-passwordtoggle">
                        <span
                          className={`icon ${showPassword ? 'show' : 'hide'}`}
                          onClick={togglePasswordVisibility}
                        >
                          {showPassword ? (
                            <Image src={eyeOpen} alt="password" />
                          ) : (
                            <Image src={eyeClose} alt="password" />
                          )}
                        </span>
                      </div>

                      {/* valid list */}
                      <ul className="act-vaildlist mt-3">
                        {validCriteria.map((criterion, index) => (
                          <li
                            key={index}
                            className={`act-vaildlist__item ${
                              criterion.valid ? 'valid' : 'invalid'
                            }`}
                          >
                            {criterion.valid ? (
                              <Image
                                height={13}
                                width={13}
                                src={checkIocn}
                                alt="check"
                              />
                            ) : (
                              <Image
                                height={13}
                                width={13}
                                src={uncheckIocn}
                                alt="check"
                              />
                            )}
                            {criterion.criterion}
                          </li>
                        ))}
                      </ul>
                      {/* error message */}
                      {/* {errors.length > 0 && (
                      <ErrorMessage name="password">
                        {(errors) => (
                          <div style={{ color: 'red' }}>
                            <div>{errors}</div>
                          </div>
                        )}
                      </ErrorMessage>
                    )} */}

                      {Object.keys(touched).length > 0 &&
                        errors.length > 0 &&
                        errors?.map((msg: any) => (
                          <>
                            <div style={{ color: 'red' }}>
                              <div>{msg}</div>
                            </div>
                          </>
                        ))}
                    </div>
                  </div>
                  {/* Footer content */}
                  <div
                    className={`${styles.act_stepsFooter} justify-content-end`}
                  >
                    <button
                      type="submit"
                      disabled={errors.length === 0 ? false : true}
                      className={`${styles.act_stepNext} act-btn act-btn-primary fs-16 mt-0`}
                    >
                      Continue
                    </button>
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
                </div>
              </div>
            </Form>
          )
        }}
      </Formik>
    </div>
  )
}

export default CreatePassword
