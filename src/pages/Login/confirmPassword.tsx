/* eslint-disable @next/next/no-img-element */
import React from 'react'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import Leftvideo from '../../Onboarding/Common/leftVideo'
import Confirm from '../../Components/confirmPassword'
import { useRemoveBodyBorder } from '../../Components/Common/Methods'

const ConfirmPassword = () => {
useRemoveBodyBorder()

  return (
    <div className={styles.act_gridsplit}>
      <Leftvideo />
      <div className={`${styles.act_onboardContent} onboardContentbetween`}>
        <Confirm />
      </div>
    </div>
  )
}

export default ConfirmPassword
