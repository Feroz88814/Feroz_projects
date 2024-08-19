/* eslint-disable @next/next/no-img-element */
import React from 'react'
import styles from '../../../Onboarding/Common/Onboarding.module.scss'
import Leftvideo from '../../../Onboarding/Common/leftVideo'
import Forgot from '../../../Components/forgotPassword'
import { useRemoveBodyBorder } from '../../../Components/Common/Methods'
import Head from 'next/head'

const ForgotPassword = () => {
  useRemoveBodyBorder()

  return (
    <div className={styles.act_gridsplit}>
      <Head>
        <title>Actualized | Forgot Password</title>
      </Head>
      <Leftvideo />
      <div className={`${styles.act_onboardContent} onboardContentbetween`}>
        <Forgot type={'company'} />
      </div>
    </div>
  )
}

export default ForgotPassword
