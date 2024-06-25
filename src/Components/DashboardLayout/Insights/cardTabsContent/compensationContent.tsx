import React, { useEffect, useState } from 'react'
import HeadingComponent from '../../Common/Title'
import NavBarGroup from '../navbarGroup'
import styles from '../../dashboardLayout.module.scss'
import PanelCard from '../panelCard'
import {
  getLoggedInUser,
  getBaseSalToTotSalRatio,
  getBonusToTotSalRatio,
  getAnualStockGrant2TotSalRatio,
} from '../../../../pages/api/dashboard'
import { useWindowSize } from '../../../Common/Methods'
//import { calculatePercentages } from '../../../Common/Methods'

const CompensationContent = ({ dashData }: any) => {
  const [baseSalary, setBaseSalary] = useState()
  const [cashBonus, setCashbonus] = useState()
  const [stockBonus, setStockbonus] = useState()
  const getIndustry: any = Object.values(dashData).filter(
    (value: any) =>
      value?.answer_type === 'userType' ||
      value?.answer_type === 'industry' ||
      value?.answer_type === 'cIndustry' ||
      value?.answer_type === 'cLIndustry',
  )
  const industryValue = getIndustry?.[0]?.answer
  const industry =
    typeof industryValue === 'object' ? industryValue[0] : industryValue

  const getRevenue: any = Object.values(dashData).filter(
    (value: any) =>
      value?.answer_type === 'revenue' ||
      value?.answer_type === 'cLRevenue' ||
      value?.answer_type === 'Crevenue',
  )
  const revenueVal = getRevenue?.[0]?.answer
  const revenue = typeof revenueVal === 'object' ? revenueVal[0] : revenueVal

  const getSalary: any = Object.values(dashData).filter(
    (value: any) => value?.answer_type === 'annualbasesalary',
  )
  const salaryVal = getSalary?.[0]?.answer
  const salary = typeof salaryVal === 'object' ? salaryVal[0] : salaryVal

  const getBonus: any = Object.values(dashData).filter(
    (value: any) => value?.answer_type === 'targetBonus',
  )
  const bonusVals = getBonus?.[0]?.answer
  const bonusVal = typeof bonusVals === 'object' ? bonusVals[0] : bonusVals

  const getValueofStock: any = Object.values(dashData).filter(
    (value: any) => value?.answer_type === 'annualvalueofstock',
  )
  const annualStock = getValueofStock?.[0]?.answer
  //Total Comp
  const data: any = dashData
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
      //}
    }
  }

  const sumof =
    (getValues?.annualbasesalary ? getValues?.annualbasesalary : 0) +
    (getValues?.annualvalueofstock ? getValues?.annualvalueofstock : 0) +
    (getValues?.targetBonus ? getValues?.targetBonus : 0) +
    (getValues?.valueofstockoptions ? getValues?.valueofstockoptions : 0)
  const totalComp = Math.round(sumof)

  const getrole: any = Object.values(dashData).filter(
    (value: any) =>
      value?.answer_type === 'cRole' || value?.answer_type === 'myManager',
  )
  const mystring =
    typeof getrole?.[0]?.answer === 'string'
      ? getrole?.[0]?.answer
      : getrole?.[0]?.answer?.[0]
  const getTitle = mystring?.match(/\((.*?)\)/)
  useEffect(() => {
    const loggedInuser: any = getLoggedInUser()
    if (loggedInuser) {
      const userType = JSON.parse(loggedInuser).user_type
      const reqBody = {
        industry: industry,
        revenue: revenue,
        designation: userType != 'CEO' ? getTitle?.[1] : userType,
        salary: salary || 0,
        total_comp: totalComp || 0,
      }
      getBaseSalToTotSalRatio(reqBody)
        .then((res: any) => {
          setBaseSalary(res.data)
        })
        .catch((err: any) => console.log(err))

      const getBonusreq = {
        industry: industry,
        revenue: revenue,
        CashBonusVal: bonusVal || 0,
        designation: userType != 'CEO' ? getTitle?.[1] : userType,
        total_comp: totalComp || 0,
      }
      getBonusToTotSalRatio(getBonusreq)
        .then((res: any) => {
          setCashbonus(res.data)
        })
        .catch((err: any) => console.log(err))

      const getStockreq = {
        industry: industry,
        revenue: revenue,
        AnnualStockGrandVal: annualStock || 0,
        designation: userType != 'CEO' ? getTitle?.[1] : userType,
        total_comp: totalComp || 0,
      }
      getAnualStockGrant2TotSalRatio(getStockreq)
        .then((res: any) => {
          setStockbonus(res.data)
        })
        .catch((err: any) => console.log(err))
    }
  }, [])
  const panelCardData = [
    {
      title: 'Base/Total Compensation',
      number: 4.5,
      value: baseSalary,
      containerId: 'chartCompen1',
      highlight: 'yes',
    },
    {
      title: 'Bonus/Total Compensation',
      number: 8.2,
      value: cashBonus,
      containerId: 'chartCompen2',
      highlight: 'yes',
    },
    {
      title: 'Stock/Total Compensation',
      number: 8.2,
      value: stockBonus,
      containerId: 'chartCompen3',
      highlight: 'yes',
    },
  ]
  const { width } = useWindowSize()

  const isDesktop = width >= 768
  return (
    <div className="act-border-rec">
      <div className="act-flexVr justify-content-lg-between act-mob-flexVr">
        <HeadingComponent title="Compensation Structure" subTitle={true} />
        {isDesktop && <NavBarGroup />}
      </div>
      <div className={styles['act-panelcards-group']}>
        {panelCardData.map((card, index) => (
          <PanelCard
            key={index}
            title={card.title}
            number={card.number}
            value={card.value}
            containerId={card.containerId}
            highlight={card.highlight}
          />
        ))}
      </div>
      {!isDesktop && (
        <div className="d-flex mt-4 justify-content-center">
          <NavBarGroup />
        </div>
      )}
    </div>
  )
}

export default CompensationContent
