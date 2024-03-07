import React, { useState } from 'react'
import CustomTabs from '../../Common/customTabs'
// import CustomCard from '../../../Common/Cards';
import styles from './tabsdashboard.module.scss'
import Content1 from '../Tabscontent/Performance/Content1'
import Content2 from '../Tabscontent/Performance/Content2'
import Content3 from '../Tabscontent/Performance/Content3'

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

const PeformanceContent = ({ dataset }: any) => {
  const [activeTab, setActiveTab] = useState(0)

  const companyPerformance: any = Object.values(dataset).filter(
    (value: any) => value?.answer_type === 'companyPerformance',
  )
  const revenue_growth =
    companyPerformance.length > 0
      ? companyPerformance[0]?.answer[0]?.revenue_growth + '%'
      : '-'
  const profit_growth =
    companyPerformance.length > 0
      ? companyPerformance[0]?.answer[0]?.profit_growth + '%'
      : '-'
  const getvalueGrowth: any = Object.values(dataset).filter(
    (value: any) => value?.answer_type === 'tsrGrowth',
  )
  const valueGrowth =
    getvalueGrowth.length > 0 ? getvalueGrowth[0]?.answer[0] + '%' : ''
  console.log(getvalueGrowth[0]?.answer[0], 'companyPerformance')

  const tabsData = [
    {
      title: 'Revenue Growth',
      description: `Your company's revenue growth, compared to peers in the industry group.`,
      number: `${revenue_growth}`,
    },
    {
      title: 'Profit Growth',
      description: `Your company's profit growth, compared to peers in the industry group.`,
      number: `${profit_growth}`,
    },
    {
      title: 'Value Growth',
      description: `Your company's TSR growth, compared to peers in the industry group.`,
      number: `${valueGrowth}`,
    },
  ]
  const TabContentComponent = tabComponents[activeTab]

  const handleTabSelect = (index: number) => {
    console.log(`Selected tab index: ${index}`)
    setActiveTab(index)
  }

  return (
    <div className={`${styles['act-tabs-grid']}`}>
      <CustomTabs tabsData={tabsData} onTabSelect={handleTabSelect} />
      {/* tabs cntent */}
      <div className={`${styles['act-cardtab-content']} act-border-rec`}>
        {TabContentComponent && <TabContentComponent />}
      </div>
    </div>
  )
}
export default PeformanceContent
