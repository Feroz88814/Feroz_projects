// pages/onboarding/role/[role].tsx
import React from 'react'
import { useRouter } from 'next/router'
import styles from '../../../Onboarding/Common/Onboarding.module.scss'
import CEOPage from '../../../Onboarding/Ceo'
import CLevelSuccessor from '../../../Onboarding/cLevelSuccessor'
import CsuiteExecutive from '../../../Onboarding/cSuiteExecutive'
import Leftvideo from '../../../Onboarding/Common/leftVideo'
import { useRemoveBodyBorder } from '../../../Components/Common/Methods'

const RolePage = () => {
  const router = useRouter()
  const { role } = router.query

  //removing border
  useRemoveBodyBorder()

  const renderRoleSpecificComponents = () => {
    switch (role) {
      case 'CEO':
        return <CEOPage setIsVideoSmall={setIsVideoSmall} />
      case 'CSuiteExecutive':
        return <CsuiteExecutive setIsVideoSmall={setIsVideoSmall} />
      case 'CLevelSuccessor':
        return <CLevelSuccessor setIsVideoSmall={setIsVideoSmall} />
      default:
        return <p>Invalid role</p>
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
