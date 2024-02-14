/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useState } from 'react'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import LoginStyle from '../login/Login.module.scss'
import * as Yup from 'yup'
import Leftvideo from '../../Onboarding/Common/leftVideo'
import StepComponent from '../../Onboarding/Common/StepComponent'
import { Formik, Form, Field, ErrorMessage } from 'formik'
const Login = () => {
  const [inputValue, setInputValue] = useState('')
  const [dummyText, setDummyText] = useState('')
  const initialValues = {
    email: '',
    password: '',
  }

  const validationSchema = Yup.object({
    email: Yup.string()
      .email('Invalid email address')
      .required('Incorrect email'),
    password: Yup.string().required('Incorrect Password'),
  })

  const handleInputChange = (event: any) => {
    const newValue = event.target.value
    setInputValue(newValue)
    const newDummyText = Array(newValue.length).fill('*').join('')
    setDummyText(newDummyText)
  }

  const onSubmit = (values: any) => {
    // Handle login logic here
    console.log('Form data submitted:', values)
  }

  useEffect(() => {
    const body = document.body
    if (body) {
      body.classList.add('removeframeborder')
      return () => {
        body.classList.remove('removeframeborder')
      }
    }
  }, [])

  return (
    <div className={styles.act_gridsplit}>
      <Leftvideo />
      <div className={`${styles.act_onboardContent} `}>
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={onSubmit}
        >
          <Form className={`${LoginStyle['act-login-wrap']}`}>
            <div className={LoginStyle.act_formconatiner}>
              <h1 className="fs-26 fw-semibold act-textgradient--slide d-inline-block mb-3 mb-md-4 pb-md-3">
                Welcome back!
              </h1>
              <StepComponent heading="Log into your Company Profile" />
              <div className={LoginStyle.act_fieldsgroup}>
                <div className="form-floating form-group act-bgtransparent my-3 ">
                  <Field
                    type="email"
                    className="form-control  fs-20"
                    name="email"
                    id="email"
                    autoComplete="off"
                    placeholder=" "
                  />
                  <label htmlFor="email" className="form-label fs-20">
                    Email Address <sup>*</sup>
                  </label>
                  <ErrorMessage
                    className="error"
                    name="email"
                    component="div"
                  />
                </div>

                <div className="form-floating form-group act-bgtransparent my-3">
                  <Field
                    type="password"
                    className="form-control  fs-20"
                    name="password"
                    id="password"
                    value={inputValue}
                    onChange={handleInputChange}
                    autoComplete="off"
                    placeholder=" "
                  />
                  <label htmlFor="password" className="form-label fs-20">
                    Password<sup>*</sup>
                  </label>
                  <div className={LoginStyle.act_passStar}>{dummyText}</div>
                  <ErrorMessage
                    className="error"
                    name="password"
                    component="div"
                  />
                </div>
              </div>
            </div>
            <div className={`${LoginStyle['act-btngroup']}`}>
              <button
                className={`act-btn act-btn-primary ${LoginStyle['act-btnsm']}`}
                type="submit"
              >
                Login
              </button>
              <button className="act-btn act-border-pri-info bg-transparent">
                Forgot Password
              </button>
            </div>
          </Form>
        </Formik>
      </div>
    </div>
  )
}

export default Login
