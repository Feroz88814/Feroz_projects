/* eslint-disable @next/next/no-img-element */
import React from 'react'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import Leftvideo from '../../Onboarding/Common/leftVideo'
import LoginForm from '../../Components/loginForm'
import { useRemoveBodyBorder } from '../../Components/Common/Methods'

const Login = () => {
useRemoveBodyBorder()

  return (
    <div className={styles.act_gridsplit}>
      <Leftvideo />
      <div className={`${styles.act_onboardContent} onboardContentbetween`}>
        <LoginForm />
      </div>
    </div>
  )
}

export default Login
