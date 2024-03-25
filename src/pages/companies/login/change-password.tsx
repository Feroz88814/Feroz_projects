/* eslint-disable @next/next/no-img-element */
import React from 'react'
import styles from '../../../Onboarding/Common/Onboarding.module.scss'
import Leftvideo from '../../../Onboarding/Common/leftVideo'
import Confirm from '../../../Components/confirmPassword'
import { useRemoveBodyBorder } from '../../../Components/Common/Methods'
import { useRouter } from 'next/router'

const ConfirmPassword = () => {
  useRemoveBodyBorder()
  const router = useRouter()

  const token = router.query.token
  React.useEffect(() => {
    if (!token) {
      router.push('/companies')
    }
  }, [router, token])

  return (
    <div className={styles.act_gridsplit}>
      <Leftvideo />
      <div className={`${styles.act_onboardContent} onboardContentbetween`}>
        <Confirm token={token} type={'company'} />
      </div>
    </div>
  )
}

export default ConfirmPassword
