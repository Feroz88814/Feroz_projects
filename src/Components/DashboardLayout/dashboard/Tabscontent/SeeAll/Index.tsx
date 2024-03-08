import React from 'react'
import Image from 'next/image'
import info from '../../../../../../public/images/info-circle.svg'
import styles from './SeeAll.module.scss'
import dynamic from 'next/dynamic'
import { currencyConverter } from '../../../../Common/Methods'
const AnimatedGaugeChart = dynamic(
  () => import('../../../../Common/SpeedMeter/AnimatedGaugeChart'),
  {
    ssr: false,
  },
)

const SeeAllIndex = ({ dataset }: any) => {
  const sizeOfRevenue: any = Object.values(dataset).filter(
    (value: any) =>
      value?.answer_type === 'revenue' ||
      value?.answer_type === 'cLRevenue' ||
      value?.answer_type === 'Crevenue',
  )
  const revenue =
    sizeOfRevenue.length > 0
      ? '$' + currencyConverter(sizeOfRevenue[0]?.answer[0])
      : '-'
  const revenueChart = parseInt(sizeOfRevenue?.[0]?.sec_data)
  const sizeOfEmp: any = Object.values(dataset).filter(
    (value: any) =>
      value?.answer_type === 'employees' ||
      value?.answer_type === 'cLEmployees' ||
      value?.answer_type === 'cEmployees',
  )
  const emp =
    sizeOfEmp.length > 0 ? currencyConverter(sizeOfEmp[0]?.answer[0]) : '-'
  const timeOfRole: any = Object.values(dataset).filter(
    (value: any) =>
      value?.answer_type === 'noofyears' ||
      value?.answer_type === 'cNoofyears' ||
      value?.answer_type === 'cLNoofyears',
  )
  const role =
    timeOfRole.length > 0
      ? currencyConverter(timeOfRole[0]?.answer[0]) + 'Yrs'
      : '-'
  const data = [
    {
      category: 'Play',
      metrics: [
        {
          name: 'Revenue Size',
          value: revenue,
          dataSet: revenueChart,
          containerId: 'revenue_size',
        },
        {
          name: 'Employee Size',
          value: emp,
          dataSet: revenueChart,
          containerId: 'employeeSize',
        },
        {
          name: 'Time In Role',
          value: role,
          dataSet: revenueChart,
          containerId: 'timeRole',
        },
      ],
    },
    {
      category: 'Performance',
      metrics: [
        {
          name: 'Revenue Growth',
          value: '--',
          dataSet: 0,
          containerId: 'revenueGrowth',
        },
        {
          name: 'Profit Growth',
          value: '--',
          dataSet: 0,
          containerId: 'profitGrowth',
        },
        {
          name: 'Value Growth',
          value: '--',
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
                    <div className={styles['act-barchart-wrap']}>
                      <AnimatedGaugeChart
                        dataset={metric.dataSet}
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
