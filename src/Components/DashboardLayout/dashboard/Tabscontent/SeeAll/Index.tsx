import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import info from '../../../../../../public/images/info-circle.svg'
import styles from './SeeAll.module.scss'
import dynamic from 'next/dynamic'
import { currencyConverter } from '../../../../Common/Methods'
import {
  getRevenueComparisonData,
  getRevenueGrowthData,
} from '../../../../../pages/api/onboardingSec'
const AnimatedGaugeChart = dynamic(
  () => import('../../../../Common/SpeedMeter/AnimatedGaugeChart'),
  {
    ssr: false,
  },
)

const SeeAllIndex = ({ dataset }: any) => {
  //Play
  const sizeOfRevenue: any = Object.values(dataset).filter(
    (value: any) =>
      value?.answer_type === 'revenue' ||
      value?.answer_type === 'cLRevenue' ||
      value?.answer_type === 'Crevenue',
  )
  const revenue =
    sizeOfRevenue.length > 0
      ? '$' + currencyConverter(sizeOfRevenue[0]?.answer)
      : '-'
  //const revenueChart = parseInt(sizeOfRevenue?.[0]?.sec_data)
  const sizeOfEmp: any = Object.values(dataset).filter(
    (value: any) =>
      value?.answer_type === 'employees' ||
      value?.answer_type === 'cLEmployees' ||
      value?.answer_type === 'cEmployees',
  )
  const emp =
    sizeOfEmp.length > 0 ? currencyConverter(sizeOfEmp[0]?.answer) : '-'
  // const empChart = parseInt(sizeOfEmp?.[0]?.sec_data || 0)

  const timeOfRole: any = Object.values(dataset).filter(
    (value: any) =>
      value?.answer_type === 'noofyears' ||
      value?.answer_type === 'cNoofyears' ||
      value?.answer_type === 'cLNoofyears',
  )
  const role =
    timeOfRole.length > 0
      ? currencyConverter(timeOfRole[0]?.answer) + 'Yrs'
      : '-'
  //const roleChart = parseInt(timeOfRole?.[0]?.sec_data || 0)

  //Peformance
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
  // const revenueGrowthChart = parseInt(revenue_growth?.[0]?.sec_data?.Yours)
  const profit_growth =
    companyPerformance.length > 0
      ? companyPerformance[0]?.answer[0]?.profit_growth + '%'
      : '-'

  // const profitGrowthChart = parseInt(companyPerformance?.[0]?.sec_data?.Yours)
  const getvalueGrowth: any = Object.values(dataset).filter(
    (value: any) => value?.answer_type === 'tsrGrowth',
  )
  const valueGrowth =
    getvalueGrowth.length > 0 ? getvalueGrowth[0]?.answer + '%' : ''

  //const valueGrowthChart = parseInt(getvalueGrowth?.[0]?.sec_data || 0)
  //console.log(revenue_growth, 'revenueGrowthChart')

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
  const [revChart, setRevChart] = useState(0)
  const [revGrow, setRevGrow] = useState(0)
  useEffect(() => {
    getRevenueComparisonData({
      industry: industry,
      revenue: Number(sizeOfRevenue[0]?.answer),
    })
      .then((res: any) => setRevChart(res.data))
      .catch((err: any) => console.log(err))

    getRevenueGrowthData({
      industry: industry,
      revenueGrowthprct:
        typeof revenue_growth[0]?.answer === 'object'
          ? revenue_growth[0]?.answer[0]
          : revenue_growth[0]?.answer,
    })
      .then((res: any) => setRevGrow(res.data?.Yours))
      .catch((err: any) => console.log(err))
  }, [])
  const data = [
    {
      category: 'Play',
      metrics: [
        {
          name: 'Revenue Size',
          value: revenue,
          dataSet: revChart,
          containerId: 'revenue_size',
        },
        {
          name: 'Employee Size',
          value: emp,
          dataSet: 0,
          containerId: 'employeeSize',
        },
        {
          name: 'Time In Role',
          value: role,
          dataSet: 0,
          containerId: 'timeRole',
        },
      ],
    },
    {
      category: 'Performance',
      metrics: [
        {
          name: 'Revenue Growth',
          value: revenueValue,
          dataSet: revGrow,
          containerId: 'revenueGrowth',
        },
        {
          name: 'Profit Growth',
          value: profit_growth,
          dataSet: 0,
          containerId: 'profitGrowth',
        },
        {
          name: 'Value Growth',
          value: valueGrowth,
          dataSet: 0,
          containerId: 'valueRevenue',
        },
      ],
    },
    {
      category: 'Pay',
      metrics: [
        {
          name: 'PV Index',
          value: '--',
          dataSet: 0,
          containerId: 'pvIndex',
        },
        {
          name: 'PM Index',
          value: '--',
          dataSet: 0,
          containerId: 'pmIndex',
        },
        {
          name: 'MA Index',
          value: '--',
          dataSet: 0,
          containerId: 'maIndex',
        },
      ],
    },
  ]
  return (
    <div>
      <div className={`${styles.custom_grid}`}>
        {data.map((categoryData, index) => (
          <div className={`${styles.cols}`} key={index}>
            <div className={`${styles.seeAllCard}`}>
              <div className={`${styles.seeAllCardHead}`}>
                <div className={`${styles.seeAllCardHeadContent}`}>
                  <h4 className="txt-primary">{categoryData.category}</h4>
                </div>
              </div>
              <div className={`${styles.seeAllCardBody}`}>
                {categoryData.metrics.map((metric, metricIndex) => (
                  <div key={metricIndex} className={`${styles.graph_card}`}>
                    <div
                      className={`${styles.graph_head} d-flex justify-content-between`}
                    >
                      <h6 className="fs-20 fw-semibold">
                        {metric.name}{' '}
                        <span>
                          <Image
                            className={`${styles.info_circle}`}
                            src={info}
                            alt=""
                          />
                        </span>
                      </h6>
                      <h6 className="fs-24 txt-blue-50 fw-semibold">
                        {metric.value}
                      </h6>
                    </div>
                    <div
                      className={`${styles['act-barchart-wrap']} ${
                        metric.dataSet > 0 && 'act-panelcard-highlight'
                      } `}
                    >
                      <AnimatedGaugeChart
                        dataSet={metric.dataSet}
                        containerId={metric.containerId}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SeeAllIndex
