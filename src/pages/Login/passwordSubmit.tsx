/* eslint-disable @next/next/no-img-element */
import React from 'react'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import Leftvideo from '../../Onboarding/Common/leftVideo'
import Passwordsubmit from '../../Components/passwordSubmit'
import { useRemoveBodyBorder } from '../../Components/Common/Methods'

const PasswordSubmit = () => {
useRemoveBodyBorder()

  return (
    <div className={styles.act_gridsplit}>
      <Leftvideo />
      <div className={`${styles.act_onboardContent} onboardContentbetween`}>
        <Passwordsubmit />
      </div>
    </div>
  )
}

export default PasswordSubmit
