import React, { useState, useEffect } from 'react'
// import * as Yup from 'yup'
import { useRouter } from 'next/router'
import { Field, Form, Formik } from 'formik'
import StepComponent from '../../Onboarding/Common/StepComponent'
// import styles from '../../Onboarding/Common/Onboarding.module.scss'
import Image from 'next/image'
import { createPassword } from '../../pages/api/onboarding'
import eyeOpen from '../../../public/images/svg/password/eye.svg'
import eyeClose from '../../../public/images/svg/password/closeEye.svg'
import checkIocn from '../../../public/images/svg/password/check.svg'
import uncheckIocn from '../../../public/images/svg/password/invaild.svg'
interface FormValues {
  password: string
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
  const emailId = router?.query?.email
  const [showPassword, setShowPassword] = useState(false)

  const togglePasswordVisibility = () => {
    setShowPassword((prevShowPassword) => !prevShowPassword)
  }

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
    console.log('Submitted:', values)
    const reqBody = {
      email: emailId,
      password: values.password,
    }
    createPassword(reqBody)
      .then((res: any) => {
        console.log('res', res.data)
        router.push('/registration/createAccount')
      })
      .catch((error) => console.log('error', error))
  }

  return (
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
            <div>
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
                        <Image src={eyeClose} alt="password" />
                      ) : (
                        <Image src={eyeOpen} alt="password" />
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
            </div>
          </Form>
        )
      }}
    </Formik>
  )
}

export default Registration
