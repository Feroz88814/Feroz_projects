import React from 'react'
import styles from '../../../Onboarding/info/info.module.scss'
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
      className={`${styles['grid-view']} ${
        isVideoSmall ? styles['min-video'] : ''
      }`}
    >
      <Leftvideo />
      <RightSideContent setIsVideoSmall={setIsVideoSmall} />
    </div>
  )
}

export default Info
