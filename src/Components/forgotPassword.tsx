import React from 'react'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import styles from '../styles/pages/Login.module.scss'
import StepComponent from '../Onboarding/Common/StepComponent'
import axios from 'axios'
import { base_url_app } from '../pages/api/base'
import { useRouter } from 'next/router'
import { showToast } from './Common/Methods'
import { authLogout } from '../pages/api/auth'

const ForgotPassword = (props: any) => {
  const { type } = props
  const validationSchema = Yup.object({
    email: Yup.string()
      .email('Invalid email address')
      .required('Incorrect email'),
  })
  const [loading, setLoading] = React.useState(false)

  const router = useRouter()

  const [token, setToken] = React.useState('')
  const [step, setstep] = React.useState(1)
  const onSubmit = (values: any) => {
    setLoading(true)
    if (type === 'company') {
      axios
        .post(base_url_app + '/company/forgot-password-send-otp', values)
        .then((res) => {
          if (res.data.success) {
            setToken(res.data.token)
            setstep(2)
          } else showToast(res.data.message)
        })
        .catch((err) => showToast(err.message))
        .finally(() => setLoading(false))
    } else {
      axios
        .post(base_url_app + '/token/forgot-password-send-otp', values)
        .then((res) => {
          if (res.data.token) {
            setToken(res.data.token)
            setstep(2)
          } else showToast(res.data.message)
        })
        .catch((err) => showToast(err.message))
        .finally(() => setLoading(false))
    }
  }

  const handleClick = () =>
    router.push(type === 'company' ? '/companies/login' : '/login')

  const [arrayValue, setArrayValue] = React.useState<(string | number)[]>([
    '',
    '',
    '',
    '',
    '',
    '',
  ])
  const [showError, setshowError] = React.useState(false)
  const inputRefs = React.useRef<(HTMLInputElement | null)[]>([])

  const onPaste = (e: React.ClipboardEvent, index: number) => {
    e.preventDefault()
    const paste = e.clipboardData.getData('text/plain').split('')
    if (paste.every((item) => !isNaN(Number(item)))) {
      let newInputValue = [...arrayValue]
      for (let i = 0; i < paste.length; i++) {
        if (index + i < arrayValue.length) {
          newInputValue[index + i] = paste[i]
        }
      }
      setArrayValue(newInputValue)
    }
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const keyCode = parseInt(e.key)
    if (
      e.key !== 'Backspace' &&
      e.key !== 'Delete' &&
      e.key !== 'Tab' &&
      !(e.metaKey && e.key === 'v') &&
      !(keyCode >= 0 && keyCode <= 9)
    ) {
      e.preventDefault()
      arrayValue.join('').length === 6
        ? setshowError(false)
        : setshowError(true)
    }
  }

  const onChange = (e: React.BaseSyntheticEvent, index: number) => {
    const input = e.target.value
    setshowError(false)
    if (!isNaN(input)) {
      setArrayValue((preValue: (string | number)[]) => {
        const newArray = [...preValue]
        newArray[index] = input
        return newArray
      })
      if (input !== '' && index < arrayValue.length - 1) {
        inputRefs.current[index + 1]?.focus()
      }
    }
  }

  const onKeyUp = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' || e.key === 'Delete') {
      setArrayValue((prevValue: (string | number)[]) => {
        const newArray = [...prevValue]
        newArray[index] = ''
        return newArray
      })
      if (index > 0) {
        inputRefs.current[index - 1]?.focus()
      }
    }
  }

  const verifyOTP = () => {
    if (arrayValue.join('').length !== 6) {
      setshowError(true)
      return
    }
    setLoading(true)
    if (type === 'company') {
      axios
        .post(
          base_url_app + '/company/forgot-password-verify-otp',
          {
            otp: arrayValue.join(''),
          },
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        )
        .then((res) => {
          if (res.data.success) {
            router.push(
              {
                pathname: `/companies/login/change-password`,
                query: { token: res.data.token },
              },
              `/companies/login/change-password`,
            )
          } else showToast(res.data.message)
        })
        .catch((err) => showToast(err.message))
        .finally(() => setLoading(false))
    } else {
      axios
        .post(
          base_url_app + '/token/forgot-password-verify-otp',
          {
            otp: arrayValue.join(''),
          },
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        )
        .then((res) => {
          if (res.data.token) {
            authLogout()
            router.push(
              {
                pathname: `/login/change-password`,
                query: { token: res.data.token },
              },
              `/login/change-password`,
            )
          } else showToast(res.data.message)
        })
        .catch((err) => showToast(err.message))
        .finally(() => setLoading(false))
    }
  }
  const resendOTPforgotpassword = () => {
    if (type === 'company') {
      axios
        .post(base_url_app + '/company/forgotPasswordResendOTP', '', {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          if (res.data.success) {
            showToast(res.data.message, 'success')
            setArrayValue(['', '', '', '', '', ''])
            setshowError(false)
          } else showToast(res.data.message)
        })
        .catch((err) => showToast(err.message))
    } else {
      axios
        .post(base_url_app + '/token/forgotPasswordResendOTP', '', {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          if (res.data.success) {
            showToast(res.data.message, 'success')
            setArrayValue(['', '', '', '', '', ''])
            setshowError(false)
          } else showToast(res.data.message)
        })
        .catch((err) => showToast(err.message))
    }
  }

  return (
    <Formik
      initialValues={{
        email: '',
      }}
      validationSchema={step === 1 ? validationSchema : undefined}
      onSubmit={(values) => {
        step === 1 ? onSubmit(values) : verifyOTP()
      }}
    >
      <Form className={`${styles['act-login-wrap']} ${styles.passwordSubmit}`}>
        <div className={styles.act_formconatiner}>
          <StepComponent heading="Forgot your Password" />
          {step === 1 ? (
            <p>Please enter the email address to reset the password</p>
          ) : (
            <p>Please enter OTP recceived on your registered mail</p>
          )}
          <div className={styles.act_fieldsgroup}>
            {step === 1 ? (
              <div className="form-floating form-group act-bgtransparent my-3">
                <Field
                  type="email"
                  className="form-control fs-20"
                  name="email"
                  id="email"
                  placeholder=" "
                />
                <label htmlFor="email" className="form-label fs-20">
                  Email Address <sup>*</sup>
                </label>
                <ErrorMessage className="error" name="email" component="div" />
              </div>
            ) : (
              <div className="act-otp-inputgroup my-2">
                {arrayValue.map((value: string | number, index: number) => (
                  <input
                    key={`index-${index}`}
                    ref={(el) => el && (inputRefs.current[index] = el)}
                    inputMode="numeric"
                    maxLength={1}
                    name="otp"
                    type="text"
                    value={String(value)}
                    onChange={(e) => onChange(e, index)}
                    onKeyUp={(e) => onKeyUp(e, index)}
                    onKeyDown={(e) => onKeyDown(e)}
                    onPaste={(e) => onPaste(e, index)}
                    className="form-control border-bottom-0 act-otpinput"
                    autoComplete="off"
                    accessKey={String(index)}
                  />
                ))}
              </div>
            )}
          </div>
          {showError && (
            <div style={{ color: 'red' }}>
              <div>Invalid OTP</div>
            </div>
          )}
          {step === 2 && (
            <button
              type="button"
              style={{ fontSize: '1rem' }}
              className="act-link act-link--pri p-0 pt-3 d-inline-block btn btn-link"
              onClick={resendOTPforgotpassword}
            >
              Resend Code
            </button>
          )}
        </div>
        <div className={styles.frgt_btngrp}>
          <button
            className={`act-btn act-btn-primary ${styles['act-btnsm']}`}
            type="submit"
            style={{ pointerEvents: loading ? 'none' : 'unset' }}
          >
            {step === 1 ? 'Reset' : 'Submit'}
            {loading && <span className={`${styles.loader} spinner-border`} />}
          </button>
          {step === 1 && (
            <button
              type="reset"
              onClick={handleClick}
              className={`act-btn act-border-pri-info bg-transparent mt-5 ${styles.forgot}`}
            >
              Back to Login
            </button>
          )}
        </div>
      </Form>
    </Formik>
  )
}

export default ForgotPassword
