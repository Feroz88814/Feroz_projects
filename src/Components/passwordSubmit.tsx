import React from 'react'
import { Formik, Form } from 'formik'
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
    password: Yup.string().required('Incorrect Password'),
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
    setLoading(true)
    axios
      .post(base_url_app + '/token/login', values)
      .then((res) => {
        setLoading(false)
        if (res.data.token) {
          localStorage.setItem('token', res.data.token)
          router.push('dashboard')
        } else alert('something went wrong')
      })
      .catch((err) => {
        setLoading(false)
        alert(err.message)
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
      onSubmit={onSubmit}
    >
      <Form className={`${styles['act-login-wrap']} ${styles.passwordSubmit}`}>
        <div className={styles.act_formconatiner}>
          {/* <h1 className="fs-26 fw-semibold act-textgradient--slide d-inline-block mb-3 mb-md-4 pb-md-3">
            Welcome back!
          </h1> */}
          <StepComponent heading="We've got you covered! Check your inbox for instructions on resetting your password." />
        </div>
        <div>
          <button
            className={`act-btn act-btn-primary ${styles['act-btnsm']}`}
            type="submit"
            onClick={handleClick}
            style={{ pointerEvents: loading ? 'none' : 'unset' }}
          >
            Login
            {loading && <span className={`${styles.loader} spinner-border`} />}
          </button>
        </div>
      </Form>
    </Formik>
  )
}

export default ForgotPassword
