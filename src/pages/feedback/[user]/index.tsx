import React from 'react'
import { useRouter } from 'next/router'
import styles from '../../../Onboarding/Common/Onboarding.module.scss'
import Leftvideo from '../../../Onboarding/Common/leftVideo'
import {
  useRemoveBodyBorder,
  isuserLoggedIn,
} from '../../../Components/Common/Methods'
const Guest = dynamic(() => import('../../../Feedback/guest'))
const Existing = dynamic(() => import('../../../Feedback/existing'))
const LoginForm = dynamic(() => import('../../../Components/loginForm'))

import dynamic from 'next/dynamic'
const RolePage = () => {
  const router = useRouter()
  const { user } = router.query
  const stepLabels = ['About me', 'Evaluate Skills']
  useRemoveBodyBorder()

  const renderRoleSpecificComponents = () => {
    if (!user) return null

    switch (user) {
      case 'Guest':
        return (
          <Guest setIsVideoSmall={setIsVideoSmall} stepLabels={stepLabels} />
        )

      case 'Existing':
        if (isuserLoggedIn()) {
          return (
            <Existing
              setIsVideoSmall={setIsVideoSmall}
              stepLabels={stepLabels}
            />
          )
        } else {
          return (
            <div
              className={`${styles.act_onboardContent} onboardContentbetween`}
            >
              <LoginForm
                title="Log into your Company Profile"
                type="existing"
              />
            </div>
          )
        }

      default:
        return <div>Invalid User</div>
    }
  }

  const [isVideoSmall, setIsVideoSmall] = React.useState(false)
  return (
    <div
      className={`${styles.act_gridsplit} ${
        isVideoSmall ? styles['split-small'] : ''
      }`}
    >
      <Leftvideo />
      {renderRoleSpecificComponents()}
    </div>
  )
}

export default RolePage
