/* eslint-disable @next/next/no-img-element */
import React from 'react'
import styles from '../../../Onboarding/Common/Onboarding.module.scss'
import Leftvideo from '../../../Onboarding/Common/leftVideo'
import Forgot from '../../../Components/forgotPassword'
import { useRemoveBodyBorder } from '../../../Components/Common/Methods'

const ForgotPassword = () => {
  useRemoveBodyBorder()

  return (
    <div className={styles.act_gridsplit}>
      <Leftvideo />
      <div className={`${styles.act_onboardContent} onboardContentbetween`}>
        <Forgot type={'company'} />
      </div>
    </div>
  )
}

export default ForgotPassword
