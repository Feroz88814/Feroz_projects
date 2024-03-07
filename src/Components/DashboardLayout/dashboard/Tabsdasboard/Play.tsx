import React, { useState } from 'react'
import CustomTabs from '../../Common/customTabs'
// import CustomCard from '../../../Common/Cards';
import styles from './tabsdashboard.module.scss'
import Content1 from '../Tabscontent/Play/Content1'
import Content2 from '../Tabscontent/Play/Content2'
import Content3 from '../Tabscontent/Play/Content3'
import { currencyConverter } from '../../../Common/Methods'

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

const PlayContent = ({ dataset }: any) => {
  console.log(dataset, 'noofyears')
  const [activeTab, setActiveTab] = useState(0)
  const sizeOfRevenue: any = Object.values(dataset).filter(
    (value: any) =>
      value?.answer_type === 'revenue' ||
      value?.answer_type === 'cLRevenue' ||
      value?.answer_type === 'Crevenue',
  )
  const revenue =
    sizeOfRevenue.length > 0
      ? '$' + currencyConverter(sizeOfRevenue[0]?.answer[0])
      : '-'
  const sizeOfEmp: any = Object.values(dataset).filter(
    (value: any) =>
      value?.answer_type === 'employees' ||
      value?.answer_type === 'cLEmployees' ||
      value?.answer_type === 'cEmployees',
  )
  const emp =
    sizeOfEmp.length > 0
      ? '$' + currencyConverter(sizeOfEmp[0]?.answer[0])
      : '-'
  const timeOfRole: any = Object.values(dataset).filter(
    (value: any) =>
      value?.answer_type === 'noofyears' ||
      value?.answer_type === 'cNoofyears' ||
      value?.answer_type === 'cLNoofyears',
  )
  const role =
    timeOfRole.length > 0
      ? currencyConverter(timeOfRole[0]?.answer[0]) + 'Yrs'
      : '-'
  console.log(sizeOfRevenue, 'test')
  const tabsData = [
    {
      title: 'Size by Revenue',
      description:
        'Your company revenue, compared to companies in your sector.',
      number: `${revenue}`,
    },
    {
      title: 'Size by Employees',
      description:
        'Your company employees, compared to companies in your sector.',
      number: `${emp}`,
    },
    {
      title: 'Time in role',
      description:
        'Your time in role compared to your peers in companies similar to yours in revenue.',
      number: `${role}`,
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
export default PlayContent
