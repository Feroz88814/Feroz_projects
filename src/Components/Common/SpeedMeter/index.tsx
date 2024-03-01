import React from 'react'
import styles from '../../../Components/Common/SpeedMeter/chart.module.scss'
import dynamic from 'next/dynamic'
// import AnimatedGaugeChart from './AnimatedGaugeChart'
// import SpeedometerGuage from '../SpeedometerGuage'

interface SpeedoMeterProps {
  dataSet?: any
  containerId?: string
  title?: string
}
const AnimatedGaugeChart = dynamic(() => import('./AnimatedGaugeChart'), {
  ssr: false,
  loading: () => <h1 className="act-textgradient--slide">Loading...</h1>,
})

const SpeedoMeter: React.FC<SpeedoMeterProps> = ({ dataSet, title }: any) => {
  return (
    <div className={styles.act_chartBox}>
      <div className={`${styles.act_chartBox__inner} text-center`}>
        <h2 className={styles.act_chartBox__heading}>{title}</h2>
        <div>
          <AnimatedGaugeChart dataSet={dataSet} containerId="chartId" />
          {/* <SpeedometerGuage/> */}
          <p className={styles.act_chartBox__txt}>
            Based on data of public companies
          </p>
        </div>
      </div>
    </div>
  )
}

export default SpeedoMeter
