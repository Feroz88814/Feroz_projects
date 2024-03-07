import React from 'react'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import styles from '../styles/Login.module.scss'
import StepComponent from '../Onboarding/Common/StepComponent'
import axios from 'axios'
import { base_url_app } from '../pages/api/base'
import { useRouter } from 'next/router'
import { isuserLoggedIn } from './Common/Methods'

const ForgotPassword = () => {
  const validationSchema = Yup.object({
    email: Yup.string()
      .email('Invalid email address')
      .required('Incorrect email'),
  })
  const [loading, setLoading] = React.useState(false)

  const router = useRouter()
  React.useEffect(() => {
    if (isuserLoggedIn()) {
      router.push('dashboard')
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onSubmit = (values: any) => {
    // alert("")
    setLoading(true)
    axios
      .post(base_url_app + '/token/login', values)
      .then((res) => {
        setLoading(false)
        if (res.data.token) {
          localStorage.setItem('token', res.data.token)
          router.push('dashboard')
        } else {
            alert('something went wrong')
            router.push('/Login/passwordSubmit');
        }
      })
      .catch(() => {
        setLoading(false)
        router.push('/Login/passwordSubmit');
      })
  }



  const handleClick = () => {
    router.push('/Login'); // Navigate to another page
  };

  return (
    <Formik
      initialValues={{
        email: '',
        password: '',
      }}
      validationSchema={validationSchema}
      onSubmit={(values)=>onSubmit(values)}
    >
      <Form className={`${styles['act-login-wrap']} ${styles.passwordSubmit}`}>
        <div className={styles.act_formconatiner}>
          {/* <h1 className="fs-26 fw-semibold act-textgradient--slide d-inline-block mb-3 mb-md-4 pb-md-3">
            Welcome back!
          </h1> */}
          <StepComponent heading="Forgot your Password" />
          <p>Please enter the email address to reset the password</p>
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

            
          </div>
        </div>
        <div className={styles.frgt_btngrp}>
          <button
            className={`act-btn act-btn-primary ${styles['act-btnsm']}`}
            type="submit"
            style={{ pointerEvents: loading ? 'none' : 'unset' }}
          >
            Reset
            {loading && <span className={`${styles.loader} spinner-border`} />}
          </button>
          <button
            type="reset"
            onClick={handleClick}
            className={`act-btn act-border-pri-info bg-transparent ${styles.forgot}`}
          >
            Back to Login
          </button>
        </div>
      </Form>
    </Formik>
  )
}

export default ForgotPassword
