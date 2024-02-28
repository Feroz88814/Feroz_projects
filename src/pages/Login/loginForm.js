// LoginForm.js
import React, { useState } from 'react'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import styles from '../login/Login.module.scss'
import StepComponent from '../../Onboarding/Common/StepComponent'

const LoginForm = () => {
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

  const handleInputChange = (event) => {
    const newValue = event.target.value
    setInputValue(newValue)
    const newDummyText = Array(newValue.length).fill('*').join('')
    setDummyText(newDummyText)
  }

  const onSubmit = (values) => {
    // Handle login logic here
    console.log('Form data submitted:', values)
  }

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      <Form className={`${styles['act-login-wrap']}`}>
        <div className={styles.act_formconatiner}>
          <h1 className="fs-26 fw-semibold act-textgradient--slide d-inline-block mb-3 mb-md-4 pb-md-3">
            Welcome back!
          </h1>
          <StepComponent heading="Login to access your personalized Dashboard" />
          <div className={styles.act_fieldsgroup}>
            <div className="form-floating form-group act-bgtransparent my-3">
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
              <ErrorMessage className="error" name="email" component="div" />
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
              <div className={styles.act_passStar}>{dummyText}</div>
              <ErrorMessage className="error" name="password" component="div" />
            </div>
          </div>
        </div>
        <div className={`${styles['act-btngroup']} flex-column flex-lg-row`}>
          <button
            className={`act-btn act-btn-primary ${styles['act-btnsm']}`}
            type="submit"
          >
            Login
          </button>
          <button className={`act-btn act-border-pri-info bg-transparent ${styles.forgot}`}>
            Forgot Password
          </button>
        </div>
      </Form>
    </Formik>
  )
}

export default LoginForm
