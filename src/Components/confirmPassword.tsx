import React from 'react'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import styles from '../pages/login/Login.module.scss'
import StepComponent from '../Onboarding/Common/StepComponent'
import axios from 'axios'
import { base_url_app } from '../pages/api/base'
import { useRouter } from 'next/router'
import { isuserLoggedIn } from './Common/Methods'

const ConfirmPassword = () => {
  const validationSchema = Yup.object({
    password: Yup.string()
    .required('Password is required'),
  confirmpassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required('Confirm Password is required'),
  })
  const [loading, setLoading] = React.useState(false)

  const router = useRouter()
  React.useEffect(() => {
    if (isuserLoggedIn()) {
      router.push('dashboard')
    }
  }, [])

  const onSubmit = (values: any) => {
    setLoading(true)
    axios
      .post(base_url_app + '/token/login', values)
      .then((res) => {
        setLoading(false)
        if (res.data.token) {
          localStorage.setItem('token', res.data.token)
          router.push('dashboard')
        } else {
            router.push('/Login/passwordSuccess');
        }
      })
      .catch(() => {
        setLoading(false)
        router.push('/Login/passwordSuccess');
        // alert(err.message)
      })
  }


  return (
    <Formik
      initialValues={{
        // email: '',
        password: '',
        confirmpassword: '',
      }}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      <Form className={`${styles['act-login-wrap']} ${styles.passwordSubmit}`}>
        <div className={styles.act_formconatiner}>
          <StepComponent heading="Enter New Password" />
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
                New Password<sup>*</sup>
              </label>
              <ErrorMessage className="error" name="password" component="div" />
            </div>

            <div className="form-floating form-group act-bgtransparent my-3">
              <Field
                type="password"
                className="form-control fs-20"
                name="confirmpassword"
                id="confirmpassword"
                autoComplete="off"
                placeholder=" "
              />
              <label htmlFor="confirmpassword" className="form-label fs-20">
                Confirm Password<sup>*</sup>
              </label>
              <ErrorMessage className="error" name="confirmpassword" component="div" />
            </div>
        </div>
        <div>
          <button
            className={`act-btn act-btn-primary ${styles['act-btnsm']}`}
            type="submit"
            // onClick={handleClick}
            style={{ pointerEvents: loading ? 'none' : 'unset' }}
          >
            Confirm
            {loading && <span className={`${styles.loader} spinner-border`} />}
          </button>
        </div>
      </Form>
    </Formik>
  )
}

export default ConfirmPassword
