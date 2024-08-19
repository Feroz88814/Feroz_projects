/* eslint-disable @next/next/no-img-element */
import React from 'react'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import Leftvideo from '../../Onboarding/Common/leftVideo'
import LoginForm from '../../Components/loginForm'
import {
  isuserLoggedIn,
  showToast,
  useRemoveBodyBorder,
} from '../../Components/Common/Methods'
import { useRouter } from 'next/router'
import Head from 'next/head'

const Login = () => {
  useRemoveBodyBorder()

  const router = useRouter()

  React.useEffect(() => {
    if (isuserLoggedIn()) {
      router.push('/executive-dashboard/dashboard')
    }
    const message = localStorage.getItem('toastMessage')
    if (message) {
      showToast(message)
      localStorage.removeItem('toastMessage')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const title = 'Login to access your personalized Dashboard'
  return (
    <div className={styles.act_gridsplit}>
      <Head>
        <title>Actualized | Login</title>
      </Head>
      <Leftvideo />
      <div className={`${styles.act_onboardContent} onboardContentbetween`}>
        <LoginForm title={title} type={'executive'} />
      </div>
    </div>
  )
}

export default Login
