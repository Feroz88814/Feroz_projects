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

const CompensationContent = ({ dashData }: any) => {
  const [baseSalary, setBaseSalary] = useState()
  const [cashBonus, setCashbonus] = useState()
  const [stockBonus, setStockbonus] = useState()
  const getIndustry: any = Object.values(dashData).filter(
    (value: any) =>
      value?.answer_type === 'userType' ||
      value?.answer_type === 'cIndustry' ||
      value?.answer_type === 'cLIndustry',
  )
  const industry = getIndustry.slice(-1)?.[0]?.answer?.[0]

  const getRevenue: any = Object.values(dashData).filter(
    (value: any) =>
      value?.answer_type === 'revenue' ||
      value?.answer_type === 'cLRevenue' ||
      value?.answer_type === 'Crevenue',
  )
  const revenue = getRevenue.slice(-1)?.[0]?.answer?.[0]

  const getSalary: any = Object.values(dashData).filter(
    (value: any) => value?.answer_type === 'annualbasesalary',
  )
  const salary = getSalary.slice(-1)?.[0]?.answer?.[0]

  const getBonus: any = Object.values(dashData).filter(
    (value: any) => value?.answer_type === 'targetBonus',
  )
  const bonusVal = getBonus.slice(-1)?.[0].answer?.[0]

  const getAnualStockGrant: any = Object.values(dashData).filter(
    (value: any) => value?.answer_type === 'annualStockGrant',
  )
  const annualStock = getAnualStockGrant.slice(-1)?.answer?.[0]

  useEffect(() => {
    const loggedInuser: any = getLoggedInUser()
    if (loggedInuser) {
      const userType = JSON.parse(loggedInuser).user_type
      const reqBody = {
        industry: industry,
        revenue: revenue,
        designation: userType,
        salary: salary,
        total_comp: 1,
      }
      getBaseSalToTotSalRatio(reqBody)
        .then((res: any) => {
          setBaseSalary(res.data)
        })
        .catch((err: any) => console.log(err))

      const getBonusreq = {
        industry: industry,
        revenue: revenue,
        CashBonusVal: bonusVal,
        designation: userType,
        total_comp: 1,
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
        designation: userType,
        total_comp: 1,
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
    },
    {
      title: 'Bonus/Total Compensation',
      number: 8.2,
      value: cashBonus,
      containerId: 'chartCompen2',
    },
    {
      title: 'Stock/Total Compensations',
      number: 8.2,
      value: stockBonus,
      containerId: 'chartCompen3',
    },
  ]
  return (
    <div className="act-border-rec">
      <div className="act-flexVr justify-content-lg-between">
        <HeadingComponent title="Compensation Structure" subTitle={true} />
        <NavBarGroup />
      </div>
      <div className={styles['act-panelcards-group']}>
        {panelCardData.map((card, index) => (
          <PanelCard
            key={index}
            title={card.title}
            number={card.number}
            containerId={card.containerId}
          />
        ))}
      </div>
    </div>
  )
}

export default CompensationContent
