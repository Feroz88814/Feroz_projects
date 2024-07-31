import React, { useState } from 'react'
// import { Link } from 'react-router-dom';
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
import { useWindowSize } from '../../../Common/Methods'
import Link from 'next/link'
import ChartIcon from '../Svg/chartIcon'
// import { useRouter } from 'next/router'

const PayContent = ({ dataset }: any) => {
  const [activeTab, setActiveTab] = useState(0)
  const [maIndex, setMaindex] = useState(0)
  const [pvIndex, setPvindex] = useState<any>(0)
  const [pmIndex, setPmindex] = useState<any>(0)

  // const router = useRouter()

  const { width } = useWindowSize()

  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold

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
      const revenueValue = sizeOfRevenue[0]?.answer
      const revenue =
        typeof revenueValue === 'object' ? revenueValue[0] : revenueValue

      const revenueGrowth: any = Object.values(dataset).filter(
        (value: any) => value?.answer_type === 'revenueGrowth',
      )
      const revenueGrowVal = revenueGrowth[0]?.answer
      const revenueGrow =
        typeof revenueGrowVal === 'object' ? revenueGrowVal[0] : revenueGrowVal

      const grossMarginpre: any = Object.values(dataset).filter(
        (value: any) => value?.answer_type === 'grossMargin',
      )
      const grossMarginVal = grossMarginpre[0]?.answer
      const grossMargin =
        typeof grossMarginVal === 'object' ? grossMarginVal[0] : grossMarginVal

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
          //if (data[key].answer !== 'targetBonus') {
          total = total + Number(data[key].answer)
          // }
        }
      }

      const sumof =
        (getValues?.annualbasesalary ? getValues?.annualbasesalary : 0) +
        (getValues?.annualvalueofstock ? getValues?.annualvalueofstock : 0) +
        (getValues?.targetBonus ? getValues?.targetBonus : 0) +
        (getValues?.valueofstockoptions ? getValues?.valueofstockoptions : 0)
      const totalComp = Math.round(sumof)

      const getrole: any = Object.values(dataset).filter(
        (value: any) =>
          value?.answer_type === 'cRole' || value?.answer_type === 'myManager',
      )
      // const mystring = getrole?.[0]?.answer
      // const getTitle = mystring?.match(/\((.*?)\)/)
      console.log(typeof getrole?.[0]?.answer, 'getrole')
      const mystring =
        typeof getrole?.[0]?.answer === 'string'
          ? getrole?.[0]?.answer
          : getrole?.[0]?.answer?.[0]
      const getTitle = mystring?.match(/\((.*?)\)/)

      getMAIndex({
        industry: industry,
        revenue: revenue,
        designation: userType !== 'CEO' ? getTitle?.[1] : userType,
        revenueGrowthprct: revenueGrow || 0,
        total_comp: totalComp || 0,
      }).then((res: any) => {
        const va = res?.data?.['dial at'] || res?.data?.['dail at'] || 0
        setMaindex(va)
      })

      getPVIndex({
        industry: industry,
        revenue: revenue,
        designation: userType !== 'CEO' ? getTitle?.[1] : userType,
        revenueGrowthprct: revenueGrow || 0,
        GrossMarginPercent: grossMargin || 0,
        total_comp: totalComp || 0,
      }).then((res: any) => {
        const va = res?.data?.['dial at'] || res?.data?.['dail at'] || 0
        setPvindex(va)
      })

      getPMIndex({
        industry: industry,
        revenue: revenue,
        designation: userType !== 'CEO' ? getTitle?.[1] : userType,
        total_comp: totalComp || 0,
      }).then((res: any) => setPmindex(res?.data?.Yours || 0))
    }
  }, [])

  const tabsData = [
    {
      title: 'Market Attractiveness (MA) Index',
      description: `Your Market Attractiveness based on pay, 
        performance and size of your current role..`,
      number: `${maIndex}`,
      content: <Content1 chartData={maIndex} />,
    },
    {
      title: 'Price Value (PV) Index',
      description: 'Your pay matched with performance in your sector.',
      number: `${pvIndex}`,
      content: <Content2 chartData={pvIndex} />,
    },
    {
      title: 'Market Pay (MP) Index',
      description: `Your pay matched with companies similar in size to your company.`,
      number: ``,
      content: <Content3 chartData={pmIndex} />,
    },
  ]

  const handleTabSelect = (index: number) => {
    setActiveTab(index)
  }

  return (
    <div className={`${styles['act-tabs-grid']}`}>
      <div>
        <CustomTabs tabsData={tabsData} onTabSelect={handleTabSelect} />
        <Link
          className={`${styles['act-moressights-link']} act-btn act-btn-primary mt-4 w-100`}
          href="/executive-dashboard/insights"
        >
          More Insights
          <ChartIcon color="#fff" />
        </Link>
      </div>
      {/* tabs cntent */}
      {/* <div className={`${styles['act-cardtab-content']} act-border-rec`}>
        {TabContentComponent && <TabContentComponent />}
      </div> */}
      {/* tabs content */}
      {isDesktop ? (
        <div className={`${styles['act-cardtab-content']} act-border-rec`}>
          {tabsData.map((tab, index) => (
            <div
              key={index}
              className={`${styles.tabContent} ${
                activeTab === index ? styles.active : ''
              }`}
            >
              {activeTab === index && <>{tab.content}</>}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  )
}
export default PayContent
