import React, { useEffect, useState } from 'react'
import CustomTabs from '../../Common/customTabs'
// import CustomCard from '../../../Common/Cards';
import styles from './tabsdashboard.module.scss'
import Content1 from '../Tabscontent/Performance/Content1'
import Content2 from '../Tabscontent/Performance/Content2'
import Content3 from '../Tabscontent/Performance/Content3'
import { getRevenueGrowthData } from '../../../../pages/api/onboardingSec'

const PeformanceContent = ({ dataset }: any) => {
  const [activeTab, setActiveTab] = useState(0)

  const companyPerformance: any = Object.values(dataset).filter(
    (value: any) => value?.answer_type === 'companyPerformance',
  )
  // const revenue_growth =
  //   companyPerformance.length > 0
  //     ? companyPerformance[0]?.answer[0]?.revenue_growth + '%'
  //     : '-'
  const revenue_growth: any = Object.values(dataset).filter(
    (value: any) => value?.answer_type === 'revenueGrowth',
  )
  const revenueValue =
    revenue_growth.length > 0 ? revenue_growth[0]?.answer + '%' : '-'
  const profit_growth = companyPerformance[0]?.answer?.profit_growth
    ? companyPerformance[0]?.answer?.profit_growth + '%'
    : '-'
  const getvalueGrowth: any = Object.values(dataset).filter(
    (value: any) => value?.answer_type === 'tsrGrowth',
  )
  const valueGrowth =
    getvalueGrowth.length > 0 ? getvalueGrowth[0]?.answer + '%' : ''

  const getIndustry: any = Object.values(dataset).filter(
    (value: any) =>
      value?.answer_type === 'userType' ||
      value?.answer_type === 'industry' ||
      value?.answer_type === 'cIndustry' ||
      value?.answer_type === 'cLIndustry',
  )
  const industryValue = getIndustry.slice(-1)?.[0]?.answer
  const industry =
    typeof industryValue === 'object' ? industryValue[0] : industryValue
  const [revGrow, setRevGrow] = useState()
  useEffect(() => {
    getRevenueGrowthData({
      industry: industry,
      revenueGrowthprct:
        typeof revenue_growth[0]?.answer === 'object'
          ? revenue_growth[0]?.answer[0]
          : revenue_growth[0]?.answer,
    })
      .then((res: any) => setRevGrow(res.data))
      .catch((err: any) => console.log(err))
  }, [])
  console.log(revGrow, 'revGrow')
  // Tab components
  const Tab1Content: React.FC = () => (
    <div>
      <Content1 chartData={revGrow} />
    </div>
  )
  const Tab2Content: React.FC = () => (
    <div>
      <Content2 chartData={profit_growth} />
    </div>
  )
  const Tab3Content: React.FC = () => (
    <div>
      <Content3 chartData={getvalueGrowth} />
    </div>
  )

  const tabComponents = [Tab1Content, Tab2Content, Tab3Content]

  const tabsData = [
    {
      title: 'Revenue Growth',
      description: `Your company's revenue growth, compared to peers in the industry group.`,
      number: `${revenueValue}`,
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
