import React, { useState } from 'react'
import CustomTabs from '../../../../Common/customTabs'
// import CustomCard from '../../../Common/Cards';
import styles from './tabsdashboard.module.scss'
import Content1 from '../Tabscontent/Profile/Profile1'
import Content2 from '../Tabscontent/Profile/Profile2'
import Content3 from '../Tabscontent/Profile/Profile3'
import James from '../../../../../../public/images/CFO/james.png'
import Ana from '../../../../../../public/images/CFO/ana.png'
import Noah from '../../../../../../public/images/CFO/noah.png'
import Chloe from '../../../../../../public/images/CFO/chloe.png'
import Oliver from '../../../../../../public/images/CFO/oliver.png'

const tabsData = [
  {
    title: 'James Chapman',
    description: 'CFO at Medi Tech',
    imageUrl: James,
  },
  {
    title: 'Ana Alvarez',
    description: 'CFO at Atlantic Skills',
    imageUrl: Ana,
  },
  {
    title: 'Noah Williams',
    description: 'CFO at Alien Tech',
    imageUrl: Noah,
  },
  {
    title: 'Chloe Carter',
    description: 'CFO at Alliance Tech',
    imageUrl: Chloe,
  },
  {
    title: 'Oliver Olivera',
    description: 'CFO at Pro Tech',
    user_profile: Oliver,
  },
]

// Tab components
const Tab1Content: React.FC = () => (
  <div>
    <Content1 />
  </div>
)
const Tab2Content: React.FC = () => (
  <div>
    <Content2 />
  </div>
)
const Tab3Content: React.FC = () => (
  <div>
    <Content3 />
  </div>
)

const tabComponents = [Tab1Content, Tab2Content, Tab3Content]

const ShortListed = (props: any) => {
  console.log('--ShortListed--', props.data)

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
export default ShortListed
