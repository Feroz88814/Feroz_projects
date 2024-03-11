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

const SalaryContent = ({ dashData }: any) => {
  const [salaryReve, setSalaryReve] = useState([])
  //const [empsalaryReve, setEmpsalaryReve] = useState([])
  const [profitRatio, setProfitRatio] = useState([])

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

  useEffect(() => {
    const loggedInuser: any = getLoggedInUser()
    if (loggedInuser) {
      const userType = JSON.parse(loggedInuser).user_type
      const reqBody = {
        industry: industry,
        in_revenue: revenue,
        designation: userType,
        total_comp: 1,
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
        designation: userType,
        GrossProfitPercent: 23,
        total_comp: 1,
      }
      getProfitRatio(profitreqBody)
        .then((res: any) => {
          setProfitRatio(res.data)
        })
        .catch((err: any) => console.log(err))
    }
  }, [])

  const panelCardData = [
    {
      title: 'Revenue/Salary',
      number: 4.5,
      value: salaryReve,
      containerId: 'chartdiv1',
    },
    {
      title: 'Employee/Salary',
      number: 8.2,
      value: '',
      containerId: 'chartdiv2',
    },
    {
      title: 'Profit/Salary',
      number: 8.2,
      value: profitRatio,
      containerId: 'chartdiv3',
    },
  ]
  return (
    <div>
      {salaryReve && (
        <div className="act-border-rec">
          <div className="act-flexVr justify-content-lg-between">
            <HeadingComponent title="Salary Ratios" subTitle={true} />
            <NavBarGroup />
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
                />
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

export default SalaryContent
