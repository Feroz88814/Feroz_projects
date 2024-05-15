import React, { useEffect, useState } from 'react'
import HeadingComponent from '../../Common/Title'
import NavBarGroup from '../navbarGroup'
import styles from '../../dashboardLayout.module.scss'
import PanelCard from '../panelCard'
import {
  getLoggedInUser,
  getSalaryRatio,
  //getEmpsalaryRatio,
  getProfitRatio,
} from '../../../../pages/api/dashboard'
import { useWindowSize } from '../../../Common/Methods'
//import { calculatePercentages } from '../../../Common/Methods'

const SalaryContent = ({ dashData }: any) => {
  const [salaryReve, setSalaryReve] = useState([])
  //const [empsalaryReve, setEmpsalaryReve] = useState([])
  console.log(dashData, 'dashData')
  const [profitRatio, setProfitRatio] = useState([])

  useEffect(() => {
    const getIndustry: any = Object.values(dashData).filter(
      (value: any) =>
        value?.answer_type === 'userType' ||
        value?.answer_type === 'industry' ||
        value?.answer_type === 'cIndustry' ||
        value?.answer_type === 'cLIndustry',
    )
    const industryValue = getIndustry.slice(-1)?.[0]?.answer
    const industry =
      typeof industryValue === 'object' ? industryValue[0] : industryValue

    const getRevenue: any =
      dashData &&
      Object.values(dashData).filter(
        (value: any) =>
          value?.answer_type === 'revenue' ||
          value?.answer_type === 'cLRevenue' ||
          value?.answer_type === 'Crevenue',
      )
    const revenueVal = getRevenue?.[0]?.answer
    const revenue = typeof revenueVal === 'object' ? revenueVal[0] : revenueVal

    const getGrossProfit: any = Object.values(dashData).filter(
      (value: any) => value?.answer_type === 'grossMargin',
    )
    const grossProfitval = getGrossProfit?.[0]?.answer
    const grossProfit =
      typeof grossProfitval === 'object' ? grossProfitval[0] : grossProfitval
    //console.log(grossProfit, 'grossProfitgrossProfit')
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

    const loggedInuser: any = getLoggedInUser()
    if (loggedInuser) {
      const userType = JSON.parse(loggedInuser).user_type
      const reqBody = {
        industry: industry,
        in_revenue: revenue,
        designation: userType != 'CEO' ? getTitle?.[1] : userType,
        total_comp: totalComp,
      }
      getSalaryRatio(reqBody)
        .then((res: any) => {
          setSalaryReve(res.data)
        })
        .catch((err: any) => console.log(err))

      // const empreqBody = {
      //   industry: 'Materials_and_Industrials',
      //   in_revenue: 512000000,
      //   designation: userType,
      //   total_comp: 1,
      // }
      // getEmpsalaryRatio(empreqBody)
      //   .then((res: any) => {
      //     setEmpsalaryReve(res.data)
      //   })
      //   .catch((err: any) => console.log(err))

      const profitreqBody = {
        industry: industry,
        revenue: revenue,
        designation: userType != 'CEO' ? getTitle?.[1] : userType,
        GrossProfitPercent: grossProfit,
        total_comp: totalComp,
      }
      getProfitRatio(profitreqBody)
        .then((res: any) => {
          setProfitRatio(res.data)
        })
        .catch((err: any) => console.log(err))
    }
  }, [dashData])
  const panelCardData = [
    {
      title: 'Revenue/Salary',
      number: 4.5,
      value: salaryReve,
      containerId: 'chartdiv1',
      highlight: 'yes',
    },
    {
      title: 'Employee/Salary',
      number: 8.2,
      value: 0,
      containerId: 'chartdiv2',
      highlight: '',
    },
    {
      title: 'Profit/Salary',
      number: 8.2,
      value: profitRatio,
      containerId: 'chartdiv3',
      highlight: 'yes',
    },
  ]
  const { width } = useWindowSize()

  const isDesktop = width >= 768
  return (
    <div>
      <div
        style={{ marginBottom: '83px' }}
        className="act-border-rec no-border-mobile"
      >
        <div className="act-flexVr justify-content-lg-between act-mob-flexVr">
          <HeadingComponent title="Productivity Ratios" subTitle={true} />
          {isDesktop && <NavBarGroup />}
        </div>
        <div className={styles['act-panelcards-group']}>
          {panelCardData.map((card, index) => {
            return (
              <PanelCard
                key={index}
                title={card.title}
                number={card.number}
                value={card.value}
                containerId={card.containerId}
                highlight={card.highlight}
              />
            )
          })}
        </div>
        {!isDesktop && <div className='d-flex mt-4 justify-content-center'>
          <NavBarGroup />
        </div>}
      </div>
    </div>
  )
}

export default SalaryContent
