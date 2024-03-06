/* eslint-disable @next/next/no-img-element */
import React from 'react'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import Leftvideo from '../../Onboarding/Common/leftVideo'
import PasswordChanged from '../../Components/passwordSuccess'
import { useRemoveBodyBorder } from '../../Components/Common/Methods'

const PasswordSuccess = () => {
useRemoveBodyBorder()

  return (
    <div className={styles.act_gridsplit}>
      <Leftvideo />
      <div className={`${styles.act_onboardContent} onboardContentbetween`}>
        <PasswordChanged />
      </div>
    </div>
  )
}

export default PasswordSuccess
