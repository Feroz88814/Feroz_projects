import React, { useState } from 'react'
import Image from 'next/image'
import { Field, Form, Formik } from 'formik'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
//import Leftvideo from '../../../Onboarding/Common/leftVideo'
import StepComponent from '../../Onboarding/Common/StepComponent'
import Link from 'next/link'
import eyeOpen from '../../../public/images/svg/password/eye.svg'
import eyeClose from '../../../public/images/svg/password/closeEye.svg'
import checkIocn from '../../../public/images/svg/password/check.svg'
import uncheckIocn from '../../../public/images/svg/password/invaild.svg'
import { showToast, useRemoveBodyBorder } from '../../Components/Common/Methods'
import {
  getUserdetails,
  registerCompany,
} from '../../pages/api/companiesOnboarding'
import { useDispatch } from 'react-redux'
import { setTitle } from '../../stores/slices/buildprofileSlice'
interface FormValues {
  password: string
}

const CreatePassword = ({ customNextStep, ownerEmail, companyType }: any) => {
  const [showPassword, setShowPassword] = useState(false)
  //const router = useRouter()
  useRemoveBodyBorder()

  const togglePasswordVisibility = () => {
    setShowPassword((prevShowPassword) => !prevShowPassword)
  }
const dispatch = useDispatch()
  const initialValues: FormValues = {
    password: '',
  }

  const validatePassword = (value: string) => {
    const errors: string[] = []

    if (!/[a-z]/.test(value)) {
      errors.push('Password must contain at least one lowercase letter')
    }

    if (!/[A-Z]/.test(value)) {
      errors.push('Password must contain at least one uppercase letter')
    }

    if (!/\d/.test(value)) {
      errors.push('Password must contain at least one number')
    }

    if (value.length < 8) {
      errors.push('Password must be at least 8 characters long')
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
      email: ownerEmail,
      password: values.password,
    }
    //Temp Move customNextStep(7, '')
    registerCompany(reqBody)
      .then((res: any) => {
        if (res.data.success) {
          getUserdetails().then((res1: any) => {
            dispatch(setTitle('Password'))
            if (res1.data.success) {
              if (!companyType) {
                customNextStep(6, '')
              } else {
                customNextStep(7, '')
              }
            } else {
              showToast(`Error: ${res?.data?.message}`)
            }
          })
        } else {
          showToast(`Error: ${res?.data?.message}`)
        }
      })
      .catch((error) => console.log('error', error))
  }

  return (
    <div className={` act-createpassword`}>
      <Formik
        initialValues={initialValues}
        onSubmit={(values) => {
          handleSubmit(values) // Proceed to the next step
        }}
      >
        {({ values, touched }) => {
          const { errors, validCriteria } = validatePassword(values.password)
          return (
            <Form className="h-100">
              <div className={`contact_form mt-0 `}>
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
                    <label htmlFor="floatingInput" className="form-label fs-20">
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
                  <p className={`${styles.act_usbased} fs-18`}>
                    Actualized is currently available exclusively to companies
                    based in the US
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
              </div>
            </Form>
          )
        }}
      </Formik>
    </div>
  )
}

export default CreatePassword
