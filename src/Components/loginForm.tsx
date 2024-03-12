import React from 'react'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import styles from '../styles/Login.module.scss'
import StepComponent from '../Onboarding/Common/StepComponent'
import axios from 'axios'
import { base_url_app } from '../pages/api/base'
import { useRouter } from 'next/router'
import { isuserLoggedIn } from './Common/Methods'

const LoginForm = () => {
  const validationSchema = Yup.object({
    email: Yup.string()
      .email('Invalid email address')
      .required('Incorrect email'),
    password: Yup.string().required('Incorrect Password'),
  })
  const [loading, setLoading] = React.useState(false)

  const router = useRouter()
  React.useEffect(() => {
    if (isuserLoggedIn()) {
      router.push('/executive-dashboard/dashboard')
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onSubmit = (values: any) => {
    setLoading(true)
    axios
      .post(base_url_app + '/token/login', values)
      .then((res) => {
        setLoading(false)
        if (res.data.token) {
          localStorage.setItem('actu_token', res.data.token)
          localStorage.setItem(
            'userDetails',
            JSON.stringify(res.data.userdetails[0]),
          )
          router.push('/executive-dashboard/dashboard')
        } else alert('something went wrong')
      })
      .catch((err) => {
        setLoading(false)
        alert(err.message)
      })
  }

  const handleClick = () => {
    router.push('/login/forgot-password') // Navigate to another page
  }

  return (
    <Formik
      initialValues={{
        email: '',
        password: '',
      }}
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
                className="form-control fs-20"
                name="password"
                id="password"
                autoComplete="off"
                placeholder=" "
              />
              <label htmlFor="password" className="form-label fs-20">
                Password<sup>*</sup>
              </label>
              <ErrorMessage className="error" name="password" component="div" />
            </div>
          </div>
        </div>
        <div className={`${styles['act-btngroup']} flex-column flex-lg-row`}>
          <button
            className={`act-btn act-btn-primary ${styles['act-btnsm']}`}
            type="submit"
            style={{ pointerEvents: loading ? 'none' : 'unset' }}
          >
            Login
            {loading && <span className={`${styles.loader} spinner-border`} />}
          </button>
          <button
            type="reset"
            onClick={handleClick}
            className={`act-btn act-border-pri-info bg-transparent ${styles.forgot}`}
          >
            Forgot Password
          </button>
        </div>
      </Form>
    </Formik>
  )
}

export default LoginForm
