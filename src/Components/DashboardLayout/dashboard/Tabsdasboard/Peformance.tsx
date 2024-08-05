import React, { useEffect, useState } from 'react'
import CustomTabs from '../../Common/customTabs'
// import CustomCard from '../../../Common/Cards';
import styles from './tabsdashboard.module.scss'
import Content1 from '../Tabscontent/Performance/Content1'
import Content2 from '../Tabscontent/Performance/Content2'
import Content3 from '../Tabscontent/Performance/Content3'
import {
  getEPSGrowthData,
  getGrossMarginValue,
  getRevenueGrowthData,
} from '../../../../pages/api/onboardingSec'
import { showToast, useWindowSize } from '../../../Common/Methods'
import { getLoggedInUser } from '../../../../pages/api/dashboard'

const PeformanceContent = ({ dataset }: any) => {
  const [activeTab, setActiveTab] = useState(0)

  const { width } = useWindowSize()

  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold

  // const companyPerformance: any = Object.values(dataset).filter(
  //   (value: any) => value?.answer_type === 'companyPerformance',
  // )

  const revenue_growth: any = Object.values(dataset).filter(
    (value: any) => value?.answer_type === 'revenueGrowth',
  )
  const revenueValue =
    revenue_growth.length > 0
      ? Math.round(revenue_growth[0]?.answer) + '%'
      : '-'

  const getvalueGrowth: any = Object.values(dataset).filter(
    (value: any) => value?.answer_type === 'epsGrowth',
  )

  const valueGrowth =
    getvalueGrowth.length > 0 ? Math.round(getvalueGrowth[0]?.answer) + '%' : ''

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
  const [marGrow, setMarGrow] = useState<any>()
  const [valGrow, setValGrow] = useState()

  useEffect(() => {
    getRevenueGrowthData({
      industry: industry,
      revenueGrowthprct:
        typeof revenue_growth[0]?.answer === 'object'
          ? revenue_growth[0]?.answer[0]
          : revenue_growth[0]?.answer,
    })
      .then((res: any) => setRevGrow(res.data))
      .catch((err) => {
        !err.response ? showToast('Networ Error') : showToast(err.message)
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataset])

  useEffect(() => {
    getGrossMarginValue({
      industry: industry,
      grossMarginPercent:
        typeof gross_growth[0]?.answer === 'object'
          ? gross_growth[0]?.answer[0]
          : gross_growth[0]?.answer,
    })
      .then((res: any) => setMarGrow(res.data))
      .catch((err) => {
        !err.response ? showToast('Networ Error') : showToast(err.message)
      })
    getEPSGrowthData({
      industry,
      epsGrowthprct: getvalueGrowth[0]?.answer,
    })
      .then((res) => setValGrow(res.data))
      .catch((err) => {
        !err.response ? showToast('Networ Error') : showToast(err.message)
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const gross_growth: any = Object.values(dataset).filter(
    (value: any) => value?.answer_type === 'grossMargin',
  )
  const profit_growth = marGrow?.Yours ? Math.round(marGrow?.Yours) + '%' : '-'

  const tabsDataArry = [
    {
      title: 'Revenue Growth',
      description: `Your company's revenue growth, compared to peers in the industry group.`,
      number: `${revenueValue}`,
      content: <Content1 chartData={revGrow} />,
    },
    {
      title: 'Profit',
      description: `Your company's profit, compared to peers in the industry group.`,
      number: `${profit_growth}`,
      content: <Content2 chartData={marGrow} />,
    },
    {
      title: 'Value Growth',
      description: `Your company's EPS growth, compared to peers in the industry group.`,
      number: `${valueGrowth}`,
      content: <Content3 chartData={valGrow} />,
    },
  ]
  const [companyType, setCompanyType] = useState<any>(false)
  useEffect(() => {
    const loggedInuser: any = getLoggedInUser()
    if (loggedInuser) {
      if (JSON.parse(loggedInuser)?.company_type === 'Private') {
        setCompanyType(true)
      }
    }
  }, [])
  companyType ? tabsDataArry.splice(-1, 1) : tabsDataArry
  const handleTabSelect = (index: number) => {
    setActiveTab(index)
  }
  return (
    <div className={`${styles['act-tabs-grid']}`}>
      {tabsDataArry && (
        <CustomTabs tabsData={tabsDataArry} onTabSelect={handleTabSelect} />
      )}
      {isDesktop ? (
        <div className={`${styles['act-cardtab-content']} act-border-rec`}>
          {tabsDataArry &&
            tabsDataArry.map((tab: any, index: number) => (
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
export default PeformanceContent
