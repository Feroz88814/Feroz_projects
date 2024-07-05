import React, { useState } from 'react'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import styles from '../styles/pages/Login.module.scss'
import StepComponent from '../Onboarding/Common/StepComponent'
import axios from 'axios'
import { base_url_app } from '../pages/api/base'
import { useRouter } from 'next/router'
import { showToast } from './Common/Methods'
import EyeClose from '../../public/images/eyeclose.svg'
import EyeOpen from '../../public/images/eyeopen.svg'
import Image from 'next/image'

const ConfirmPassword = ({ token, type }: any) => {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword)
  }
  const validationSchema = Yup.object({
    // password: Yup.string().required('Password is required'),
    password: Yup.string()
      .required('Password is required')
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        'Password must contain at least 8 characters, one uppercase, one lowercase, one number and one special case character',
      ),
    confirmpassword: Yup.string()
      .oneOf([Yup.ref('password')], 'Passwords must match')
      .required('Confirm Password is required'),
  })
  const [loading, setLoading] = React.useState(false)

  const router = useRouter()

  const [paswordChanged, setPaswordChanged] = React.useState(false)

  const onSubmit = (values: any) => {
    setLoading(true)
    const data = { newpwd: values.password, confirmpwd: values.confirmpassword }
    if (type === 'company') {
      axios
        .post(base_url_app + '/company/reset-password', data, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          setLoading(false)
          if (res.data.success) {
            localStorage.clear()
            showToast(
              'Password changed successfully. Please log in with the new password.',
              'success',
            )
            router.push('/companies/login')
            setPaswordChanged(true)
          } else {
            showToast(res.data.message)
          }
        })
        .catch((err) => {
          setLoading(false)
          showToast(err.message)
        })
    } else {
      axios
        .post(base_url_app + '/token/reset-password', data, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          setLoading(false)
          if (res.data.success) {
            localStorage.clear()
            showToast(
              'Password changed successfully. Please log in with the new password.',
              'success',
            )
            router.push('/login')
            setPaswordChanged(true)
          } else {
            showToast(res.data.message)
          }
        })
        .catch((err) => {
          setLoading(false)
          showToast(err.message)
        })
    }
  }
  const handleClick = () => {
    if (type === 'company') {
      router.push('/companies/login')
    } else {
      router.push('/login')
    }
  }

  return (
    <>
      {!paswordChanged ? (
        <Formik
          initialValues={{
            password: '',
            confirmpassword: '',
          }}
          validationSchema={validationSchema}
          onSubmit={onSubmit}
        >
          <Form
            className={`${styles['act-login-wrap']} ${styles.passwordSubmit}`}
          >
            <div className={styles.act_formconatiner}>
              <StepComponent heading="Enter New Password" />
              <div className="form-floating form-group act-bgtransparent my-3">
                <Field
                  type={showPassword ? 'text' : 'password'}
                  className="form-control fs-20"
                  name="password"
                  id="password"
                  autoComplete="off"
                  placeholder=" "
                />
                <label htmlFor="password" className="form-label fs-20">
                  New Password<sup>*</sup>
                </label>
                <span
                  className="position-absolute"
                  style={{
                    right: '10px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    cursor: 'pointer',
                  }}
                  onClick={togglePasswordVisibility}
                >
                  {/* <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} /> */}
                  {showPassword ? (
                    <Image
                      src={EyeOpen}
                      alt=""
                      style={{
                        right: '10px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        cursor: 'pointer',
                      }}
                    />
                  ) : (
                    <Image
                      src={EyeClose}
                      alt=""
                      style={{
                        right: '10px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        cursor: 'pointer',
                      }}
                    />
                  )}
                </span>
                <ErrorMessage
                  className="error"
                  name="password"
                  component="div"
                />
              </div>

              <div className="form-floating form-group act-bgtransparent my-3">
                <Field
                  type={showConfirmPassword ? 'text' : 'password'}
                  className="form-control fs-20"
                  name="confirmpassword"
                  id="confirmpassword"
                  autoComplete="off"
                  placeholder=" "
                />
                <label htmlFor="confirmpassword" className="form-label fs-20">
                  Confirm Password<sup>*</sup>
                </label>
                <span
                  className="position-absolute"
                  style={{
                    right: '10px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    cursor: 'pointer',
                  }}
                  onClick={toggleConfirmPasswordVisibility}
                >
                  {/* <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} /> */}
                  {showConfirmPassword ? (
                    <Image
                      src={EyeOpen}
                      alt=""
                      style={{
                        right: '10px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        cursor: 'pointer',
                      }}
                    />
                  ) : (
                    <Image
                      src={EyeClose}
                      alt=""
                      style={{
                        right: '10px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        cursor: 'pointer',
                      }}
                    />
                  )}
                </span>
                <ErrorMessage
                  className="error"
                  name="confirmpassword"
                  component="div"
                />
              </div>
            </div>
            <div>
              <button
                className={`act-btn act-btn-primary ${styles['act-btnsm']}`}
                type="submit"
                style={{ pointerEvents: loading ? 'none' : 'unset' }}
              >
                Confirm
                {loading && (
                  <span className={`${styles.loader} spinner-border`} />
                )}
              </button>
            </div>
          </Form>
        </Formik>
      ) : (
        <div>
          <div className={styles.act_formconatiner}>
            <StepComponent heading="Password Changed" />
            <p>Your Password has been changed successfully</p>
          </div>
          <button
            className={`act-btn act-btn-primary ${styles['act-btnsm']}`}
            type="submit"
            onClick={handleClick}
            style={{ pointerEvents: loading ? 'none' : 'unset' }}
          >
            Login
          </button>
        </div>
      )}
    </>
  )
}

export default ConfirmPassword
