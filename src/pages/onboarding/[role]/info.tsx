import React from 'react'
import styles from '../../../Onboarding/Common/Onboarding.module.scss'
import Leftvideo from '../../../Onboarding/Common/leftVideo'
import RightSideContent from '../../../Onboarding/info/rightSide/RightSideContent'
import { useRemoveBodyBorder } from '../../../Components/Common/Methods'

const Info = () => {
  // const router=useRouter()
  // console.log('raj',router.query)
  const [isVideoSmall, setIsVideoSmall] = React.useState(false)

  //removing border
  useRemoveBodyBorder()

  return (
    <div
    className={`${styles.act_gridsplit} ${
      isVideoSmall ? styles['split-small'] : ''
      }`}
    >
      <Leftvideo />
      <RightSideContent setIsVideoSmall={setIsVideoSmall} />
    </div>
  )
}

export default Info
