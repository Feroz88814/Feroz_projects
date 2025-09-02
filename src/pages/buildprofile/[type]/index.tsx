// pages/onboarding/role/[role].tsx
import React from 'react'
import { useRouter } from 'next/router'
import styles from '../../../Onboarding/Common/Onboarding.module.scss'
import PublicPage from '../../../Buildprofile/Public'
import PrivatePage from '../../../Buildprofile/Private'
import Leftvideo from '../../../Onboarding/Common/leftVideo'
import { useRemoveBodyBorder } from '../../../Components/Common/Methods'
import { RootState } from '../../../stores/slices/configureStore'
import { useSelector } from "react-redux";
const RolePage = () => {
  const router = useRouter()
  const { type } = router.query
  //console.log(router.query, 'router.query')
  //removing border
  useRemoveBodyBorder()

  const renderTypeSpecificComponents = () => {
    switch (type) {
      case 'Public':
        return <PublicPage />
      case 'Private':
        return <PrivatePage/>

      default:
        return <p>Invalid type</p>
    }
  }
   const isVideoSmall = useSelector(
    (state: RootState) => state.video.isVideoSmall
  );
//  const [isVideoSmall] = React.useState(false)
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
