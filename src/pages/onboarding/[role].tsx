// pages/onboarding/role/[role].tsx
import React, { useEffect } from 'react'
import { useRouter } from 'next/router'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import CEOPage from '../../Onboarding/Ceo'
import CLevelSuccessor from '../../Onboarding/cLevelSuccessor'
import CsuiteExecutive from '../../Onboarding/cSuiteExecutive'
import Leftvideo from '../../Onboarding/Common/leftVideo'

const RolePage = () => {
  const router = useRouter()
  const { role } = router.query
  console.log('Selected Role:', role)
  useEffect(() => {
    const body = document.body
    if (body) {
      body.classList.add('removeframeborder')
      return () => {
        body.classList.remove('removeframeborder')
      }
    }
  }, [])

  // Render the appropriate components based on the role
  const renderRoleSpecificComponents = () => {
    switch (role) {
      case 'CEO':
        return <CEOPage setIsVideoSmall={setIsVideoSmall}/>
      case 'CSuiteExecutive':
        return <CsuiteExecutive  setIsVideoSmall={setIsVideoSmall}/>
      case 'CLevelSuccessor':
        return <CLevelSuccessor setIsVideoSmall={setIsVideoSmall} />
      default:
        return <p>Invalid role</p>
    }
  }
  const [isVideoSmall, setIsVideoSmall] = React.useState(false)
  return (
    <div
      className={`${styles.act_gridsplit} act-split ${
        isVideoSmall ? styles['split-small'] : ''
      }`}
    >
      {isVideoSmall ? <Leftvideo /> : <Leftvideo />}
      {renderRoleSpecificComponents()}
    </div>
  )
}

export default RolePage
