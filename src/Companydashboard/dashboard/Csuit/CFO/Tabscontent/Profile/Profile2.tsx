import React from 'react'
import dynamic from 'next/dynamic'
import HeadingComponent from '../../../../../Common/Title'
import ProfileHeading from '../../Profilehead'
import styles from '../../Tabsdasboard/tabsdashboard.module.scss'
import Ana from '../../../../../../../public/images/CFO/ana.png'
import Icon from '../../../../../../../public/images/CFO/company.png'
import Icon2 from '../../../../../../../public/images/CFO/brief_case.png'
import Icon3 from '../../../../../../../public/images/CFO/map.png'
import Email from '../../../../../../../public/images/CFO/mail.png'
const AnimatedGaugeChart = dynamic(
  () =>
    import('../../../../../../Components/Common/SpeedMeter/AnimatedGaugeChart'),
  { ssr: false },
)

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
const tabsData = [{ title: 'Drop' }, { title: 'Keep' }]

const handleTabSelect = (index: number) => {
  console.log(`Button ${index + 1} selected: ${tabsData[index].title}`)
  // setActiveTab(index);
}

const Content2 = () => {
  return (
    <div>
      <div className={`${styles['act-flex-inline']} mb-md-4`}>
        <ProfileHeading
          title="Ana Alvarez"
          subTitle="CFO at Atlantic Skills"
          imageUrl={Ana}
          profileData={profileData}
          email="jameschapman@meditech.org"
          tabsData={tabsData}
          onTabSelect={handleTabSelect}
          emailIcon={Email}
        />
      </div>

      <div className={`${styles['act-animated-maincontent']} m-4 p-5`}>
        <HeadingComponent
          title="Total Experience as a Chief Human Resources Officer"
          chartTitle={true}
        />
        <AnimatedGaugeChart />
      </div>
    </div>
  )
}
export default Content2
