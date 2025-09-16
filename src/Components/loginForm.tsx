import React from 'react'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import styles from '../styles/pages/Login.module.scss'
import StepComponent from '../Onboarding/Common/StepComponent'
// import { useWindowSize } from '../Components/Common/Methods'
import { useRouter } from 'next/router'
import { isuserLoggedIn, showToast } from './Common/Methods'
import { authLogin, companyAuthLogin } from '../pages/api/auth'
import { getUserdetails } from '../pages/api/onboarding'
import Image from 'next/image'
import Brandlogo from '../../public/images/svg/mobile-logo.svg'
// import NavbarLogo from '../../public/images/svg/mobile-logo.svg'
import EyeCLose from '../../public/images/eyeclose.svg';
import EyeOpen from '../../public/images/eyeopen.svg';
import Link from 'next/link'

const LoginForm = (props: any) => {
  const [showPassword, setShowPassword] = React.useState(false);


  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  const { title, type } = props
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
      router.push('/')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

const onSubmit = (values: any) => {
  setLoading(true)

  if (type === 'executive') {
    authLogin(values).then((res: any) => {
      if (res?.data?.success) {
        getUserdetails().then((res: any) => {
          setLoading(false)
          if (res?.data?.success) {
            router.push('/executive-dashboard/dashboard')
          } else {
            setLoading(false)
            showToast(
              res?.data?.message || 'Something went wrong, please try again',
            )
          }
        })
      } else {
        setLoading(false)
        showToast(
          res?.data?.message || 'Something went wrong, please try again',
        )
      }
    })
  } else if (type === 'existing') {
    authLogin(values).then((res: any) => {
      if (res?.data?.success) {
        getUserdetails().then((res: any) => {
          setLoading(false)
          if (res?.data?.success) {
            router.push('/feedback/Existing')
          } else {
            setLoading(false)
            showToast(
              res?.data?.message || 'Something went wrong, please try again',
            )
          }
        })
      } else {
        setLoading(false)
        showToast(
          res?.data?.message || 'Something went wrong, please try again',
        )
      }
    })
  } else {
    companyAuthLogin(values).then((res: any) => {
      setLoading(false)
      if (res?.data?.success) {
        router.push('/companieslite/dashboard')
      } else {
        setLoading(false)
        showToast(
          res?.data?.message || 'Something went wrong, please try again',
        )
      }
    })
  }
}


  const handleClick = () => {
    if (type === 'company') {
      router.push('/companies/login/forgot-password')
    } else {
      router.push('/login/forgot-password')
    }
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
          <div>
            <div className={styles.act_mobileLogo}>
             <Link href='/'>
             <Image src={Brandlogo} alt="brand logo" />
             </Link>
            </div>
            <h1 className="fs-26 fw-semibold act-textgradient--slide d-inline-block mb-3 mb-md-4 pb-md-3">
              Welcome back!
            </h1>
          </div>

          <StepComponent heading={title} />
          <div className={styles.act_fieldsgroup}>
            <div className="form-floating form-group act-bgtransparent my-3">
              <Field
                type="email"
                className="form-control  fs-20"
                name="email"
                id="email"
                placeholder=" "
              />
              <label htmlFor="email" className="form-label fs-20">
                Email Address<sup style={{ color: "#2E2E32", fontWeight: "500", fontSize: "20px", top: "-3px" }}>*</sup>
              </label>
              <ErrorMessage className="error" name="email" component="div" />
            </div>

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
                Password<sup style={{ color: "#2E2E32", fontWeight: "500", fontSize: "20px", top: "-5px" }}>*</sup>
              </label>
              <span
                className="position-absolute"
                style={{ right: '10px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer' }}
                onClick={togglePasswordVisibility}
              >
                {/* <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} /> */}
                {showPassword ? <Image src={EyeOpen} alt="" style={{ right: '10px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer' }} /> : <Image src={EyeCLose} alt="" style={{ right: '10px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer' }} />}
              </span>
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
