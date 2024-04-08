import React, { useState } from 'react'
import CustomTabs from '../../../../Common/customTabs'
import styles from './tabsdashboard.module.scss'
import Content2 from '../Tabscontent/Profile/Profile2'
import Ana from '../../../../../../public/images/CFO/ana.png'

const tabsData = [
  {
    title: 'Ana Alvarez',
    description: 'CFO at Atlantic Skills',
    user_profile: Ana,
  },
]

// Tab components

const Tab2Content: React.FC = () => (
  <div>
    <Content2 />
  </div>
)

const tabComponents = [Tab2Content]

const OfferDeclined = (props: any) => {
  console.log('---Interview--', props.data)
  const [activeTab, setActiveTab] = useState(0)
  const TabContentComponent = tabComponents[activeTab]

  const handleTabSelect = (index: number) => {
    console.log(`Selected tab index: ${index}`)
    setActiveTab(index)
  }

  return (
    <div className={`${styles['act-tabs-grid']}`}>
      <CustomTabs tabsData={tabsData} onTabSelect={handleTabSelect} />
      {/* tabs cntent */}
      <div className={`${styles['act-cardtab-content']} col-md-8`}>
        {TabContentComponent && <TabContentComponent />}
      </div>
    </div>
  )
}
export default OfferDeclined
