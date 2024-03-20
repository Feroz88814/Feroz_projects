import React, { useState } from 'react'
import CustomTabs from '../../Common/customTabs'
// import CustomCard from '../../../Common/Cards';
import styles from './tabsdashboard.module.scss'

//import { currencyConverter } from '../../../Common/Methods'
import Content1 from '../Tabscontent/Pay/Content1'
import Content2 from '../Tabscontent/Pay/Content2'
import Content3 from '../Tabscontent/Pay/Content3'
import { getLoggedInUser } from '../../../../pages/api/dashboard'
import {
  getMAIndex,
  getPMIndex,
  getPVIndex,
} from '../../../../pages/api/onboardingSec'
import { calculatePercentages } from '../../../Common/Methods'

const PayContent = ({ dataset }: any) => {
  const [activeTab, setActiveTab] = useState(0)
  const [maIndex, setMaindex] = useState()
  const [pvIndex, setPvindex] = useState()
  const [pmIndex, setPmindex] = useState()

  React.useEffect(() => {
    const loggedInuser: any = getLoggedInUser()
    if (loggedInuser) {
      const userType = JSON.parse(loggedInuser).user_type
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

      const sizeOfRevenue: any = Object.values(dataset).filter(
        (value: any) =>
          value?.answer_type === 'revenue' ||
          value?.answer_type === 'cLRevenue' ||
          value?.answer_type === 'Crevenue',
      )
      const revenue = sizeOfRevenue[0]?.answer

      const revenueGrowth: any = Object.values(dataset).filter(
        (value: any) => value?.answer_type === 'revenueGrowth',
      )
      const revenueGrow = revenueGrowth[0]?.answer

      const grossMarginpre: any = Object.values(dataset).filter(
        (value: any) => value?.answer_type === 'grossMargin',
      )
      const grossMargin = grossMarginpre[0]?.answer

      //Total Comp
      const data: any = dataset
      let total: number = 0
      const getValues: any = []
      const getArrayValues = [
        'annualbasesalary',
        'targetBonus',
        'annualvalueofstock',
        'valueofstockoptions',
      ]
      for (const key in data) {
        if (
          data.hasOwnProperty(key) &&
          getArrayValues.includes(data[key].answer_type)
        ) {
          getValues[data[key].answer_type] = data[key].answer
          if (data[key].answer !== 'targetBonus') {
            total = total + Number(data[key].answer)
          }
        }
      }
      const annualBonus = calculatePercentages(
        getValues?.annualbasesalary,
        getValues?.targetBonus,
      )
      const totalComp = Math.round(total + Number(annualBonus))
      getMAIndex({
        industry: industry,
        revenue: revenue,
        designation: userType,
        revenueGrowthprct: revenueGrow,
        total_comp: totalComp,
      }).then((res: any) => setMaindex(res.data))

      getPVIndex({
        industry: industry,
        revenue: revenue,
        designation: userType,
        revenueGrowthprct: revenueGrow,
        GrossMarginPercent: grossMargin,
        total_comp: totalComp,
      }).then((res: any) => setPvindex(res.data))

      getPMIndex({
        industry: industry,
        revenue: revenue,
        designation: userType,
        total_comp: totalComp,
      }).then((res: any) => setPmindex(res.data))
    }
  }, [])
  const tabsData = [
    {
      title: 'MA Index',
      description: `Your Market Attractiveness based on pay, 
        performance and size of your current role..`,
      number: `${maIndex}`,
    },
    {
      title: 'PV Index',
      description: 'Your pay matched with performance in your sector.',
      number: `${pvIndex}`,
    },
    {
      title: 'PM Index',
      description: `Your pay matched with companies similar in size to your company.`,
      number: `${pmIndex}`,
    },
  ]

  // Tab components
  const Tab1Content: React.FC = () => (
    <div>
      <Content1 chartData={maIndex} />
    </div>
  )
  const Tab2Content: React.FC = () => (
    <div>
      <Content2 chartData={pvIndex} />
    </div>
  )
  const Tab3Content: React.FC = () => (
    <div>
      <Content3 chartData={pmIndex} />
    </div>
  )

  const tabComponents = [Tab1Content, Tab2Content, Tab3Content]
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
export default PayContent
