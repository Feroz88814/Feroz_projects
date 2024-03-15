import React from 'react'
import styles from './panelCard.module.scss'
import dynamic from 'next/dynamic'

const BarChart = dynamic(() => import('../../../Common/BarGraph/BarChart'), {
  ssr: false,
})

const PanelCard = ({ title, number, value, containerId, highlight }: any) => {
  console.log(number, 'number')
  const chartValue = {
    median: 50,
    Yours: value?.Yours,
    '90th_Percentile': 90,
  }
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
          containerId={containerId}
          value={chartValue}
          min={0}
          max={100}
          units={'%'}
        />
      </div>
    </div>
  )
}

export default PanelCard
