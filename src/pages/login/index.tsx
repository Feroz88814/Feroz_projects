/* eslint-disable @next/next/no-img-element */
import React, { useEffect } from 'react'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import Leftvideo from '../../Onboarding/Common/leftVideo'
import LoginForm from './loginForm'

const Login = () => {
  useEffect(() => {
    const body = document.body
    if (body) {
      body.classList.add('removeframeborder')
      return () => {
        body.classList.remove('removeframeborder')
      }
    }
  }, [])

  return (
    <div className={styles.act_gridsplit}>
      <Leftvideo />
      <div
        className={`${styles.act_onboardContent} onboardContentbetween`} >
        <LoginForm />
      </div>
    </div>
  )
}

export default Login
