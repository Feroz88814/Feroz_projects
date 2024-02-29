import React from 'react'
// import dynamic from 'next/dynamic'
import HeadingComponent from '../../../../../Common/Title'
import ProfileHeading from '../../Profilehead'
import styles from '../../Tabsdasboard/tabsdashboard.module.scss'
import James from '../../../../../../../public/images/CFO/james.png'
import Icon from '../../../../../../../public/images/CFO/company.png'
import Icon2 from '../../../../../../../public/images/CFO/brief_case.png'
import Icon3 from '../../../../../../../public/images/CFO/map.png'
import Email from '../../../../../../../public/images/CFO/mail.png'

// const AnimatedGaugeChart = dynamic(
//   () =>
//     import('../../../../../../Components/Common/SpeedMeter/AnimatedGaugeChart'),
//   { ssr: false },
// )

const profileData = [
  {
    title: 'Medi Tech',
    imageUrl: Icon,
  },
  {
    title: 'Financial Services',
    imageUrl: Icon2,
  },
  {
    title: 'Buffalo, New York',
    imageUrl: Icon3,
  },
]

const Content1 = () => {
  const tabkey = localStorage.getItem('tabKeys')
  return (
    <div>
      <div className={`${styles['act-flex-inline']} mb-md-4`}>
        <ProfileHeading
          title="James Chapman"
          subTitle="Chief Financial Officer"
          imageUrl={James}
          profileData={profileData}
          email="jameschapman@meditech.org"
          emailIcon={Email}
          tabkey={tabkey}
        />
      </div>
      <div className={`${styles['act-animated-maincontent']} m-4 p-5`}>
        <HeadingComponent
          title="Total Experience as a Chief Human Resources Officer"
          chartTitle={true}
        />
        {/* <AnimatedGaugeChart /> */}
      </div>
    </div>
  )
}
export default Content1
