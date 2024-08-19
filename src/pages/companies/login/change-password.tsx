/* eslint-disable @next/next/no-img-element */
import React, { useState } from 'react'
import styles from '../../../Onboarding/Common/Onboarding.module.scss'
import Leftvideo from '../../../Onboarding/Common/leftVideo'
import Confirm from '../../../Components/confirmPassword'
import { useRemoveBodyBorder } from '../../../Components/Common/Methods'
import { useRouter } from 'next/router'
import Head from 'next/head'

const ConfirmPassword = () => {
  useRemoveBodyBorder()
  const router = useRouter()
  const token = router.query.token
  const [tokenVal, setTokenVal] = useState<any>()
  React.useEffect(() => {
    if (!token) {
      router.push('/companies/login/forgot-password')
    } else {
      setTokenVal(token)
      router.replace(router.pathname)
    }
  }, [])
  return (
    <div className={styles.act_gridsplit}>
      <Head>
        <title>Actualized | Change Password</title>
      </Head>
      <Leftvideo />
      <div className={`${styles.act_onboardContent} onboardContentbetween`}>
        <Confirm token={tokenVal} type={'company'} />
      </div>
    </div>
  )
}

export default ConfirmPassword
