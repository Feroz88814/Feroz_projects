// pages/onboarding/role/[role].tsx
import React from 'react'
import { useRouter } from 'next/router'
import styles from '../../../Onboarding/Common/Onboarding.module.scss'
import PublicPage from '../../../Buildprofile/Public'
import PrivatePage from '../../../Buildprofile/Private'
import CsuiteExecutive from '../../../Onboarding/cSuiteExecutive'
import Leftvideo from '../../../Onboarding/Common/leftVideo'
import { useRemoveBodyBorder } from '../../../Components/Common/Methods'

const RolePage = () => {
  const router = useRouter()
  const { type } = router.query

  //removing border
  useRemoveBodyBorder()

  const renderTypeSpecificComponents = () => {
    switch (type) {
      case 'Public':
        return <PublicPage setIsVideoSmall={setIsVideoSmall} />
      case 'Private':
        return <PrivatePage setIsVideoSmall={setIsVideoSmall} />

      default:
        return <p>Invalid type</p>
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
      {renderTypeSpecificComponents()}
    </div>
  )
}

export default RolePage
