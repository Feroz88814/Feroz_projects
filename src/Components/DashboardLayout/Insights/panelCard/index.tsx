import React from 'react'
import styles from './panelCard.module.scss'
import dynamic from 'next/dynamic'

const BarChart = dynamic(() => import('../../../Common/BarGraph/BarChart'), {
  ssr: false,
})

const PanelCard = ({ title, number, value, containerId, highlight }: any) => {
  console.log(number, 'number')
  const chartValue =
    title === 'Revenue/Salary' ||
    title === 'Profit/Salary' ||
    title === 'Base/Total Compensation' ||
    title === 'Bonus/Total Compensation' ||
    title === 'Stock/Total Compensation'
      ? {
          median: value?.median,
          Yours: value?.Yours,
          '90th_Percentile': value?.['90th_Percentile'],
        }
      : {
          median: 0,
          Yours: 0,
          '90th_Percentile': 0,
        }
  const min =
    title === 'Revenue/Salary' || title === 'Profit/Salary'
      ? value?.YRange
        ? Math.min(...value?.YRange)?.toFixed(2)
        : 0
      : 0
  const max =
    title === 'Revenue/Salary' || title === 'Profit/Salary'
      ? value?.YRange
        ? Math.max(...value?.YRange)?.toFixed(2)
        : 100
      : 100
  const unit =
    title === 'Revenue/Salary' || title === 'Profit/Salary' ? '$' : '%'
  return (
    <div className={`${styles['act-panelcard']} act-border-rec p-0`}>
      <div className={`${styles['act-panelcard__head']} act-flexVr`}>
        <h4 className={`mb-0 ${styles['act-panelcard__title']} fs-18`}>
          {title}
        </h4>
        {/* <span className="fw-semibold txt-blue-40">{number}</span> */}
      </div>
      <div
        className={`${styles['act-panelcard__body']} ${
          highlight ? 'act-panelcard-highlight' : ''
        }`}
      >
        <BarChart
          errorLabel={true}
          containerId={containerId}
          value={chartValue}
          min={min}
          max={max}
          units={unit}
        />
      </div>
    </div>
  )
}

export default PanelCard
