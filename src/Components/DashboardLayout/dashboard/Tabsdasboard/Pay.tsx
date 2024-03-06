import React, { useState } from 'react'
import CustomTabs from '../../Common/customTabs'
// import CustomCard from '../../../Common/Cards';
import styles from './tabsdashboard.module.scss'

//import { currencyConverter } from '../../../Common/Methods'
import Content1 from '../Tabscontent/Pay/Content1'
import Content2 from '../Tabscontent/Pay/Content2'
import Content3 from '../Tabscontent/Pay/Content3'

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

const PayContent = ({ dataset }: any) => {
  console.log(dataset, 'noofyears')
  const [activeTab, setActiveTab] = useState(0)
  // const sizeOfRevenue: any = Object.values(dataset).filter(
  //   (value: any) => value?.answer_type === 'revenue',
  // )
  // const sizeOfEmp: any = Object.values(dataset).filter(
  //   (value: any) => value?.answer_type === 'employees',
  // )
  // const timeOfRole: any = Object.values(dataset).filter(
  //   (value: any) => value?.answer_type === 'noofyears',
  // )
  // console.log(sizeOfRevenue, 'test')
  const tabsData = [
    {
      title: 'MA Index',
      description: `Your Market Attractiveness based on pay, 
        performance and size of your current role..`,
      number: `45.7`,
    },
    {
      title: 'PV Index',
      description: 'Your pay matched with performance in your sector.',
      number: `12.9`,
    },
    {
      title: 'PM Index',
      description: `Your pay matched with companies similar in size to your company.`,
      number: `23`,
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
export default PayContent
