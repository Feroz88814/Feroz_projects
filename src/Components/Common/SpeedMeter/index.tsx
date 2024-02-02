import React from 'react'
import styles from '../../../Components/Common/SpeedMeter/speedmeter.module.scss'
import dynamic from 'next/dynamic'
// import AnimatedGaugeChart from './AnimatedGaugeChart'
// import SpeedometerGuage from '../SpeedometerGuage'

interface SpeedoMeterProps {}
const AnimatedGaugeChart = dynamic(() => import('./AnimatedGaugeChart'), {
  ssr: false,
  loading: () => <h1 className="act-textgradient--slide">Loading...</h1>,
})
const SpeedoMeter: React.FC<SpeedoMeterProps> = ({}) => {
  return (
    <div className={styles.act_speedmeterBox}>
      <div className={`${styles.act_speedmeterBox__inner} text-center`}>
        <h2 className={styles.act_speedmeterBox__heading}>
          Size of your company By Revenue
        </h2>
        <div>
          <AnimatedGaugeChart />
          {/* <SpeedometerGuage/> */}
          <p className={styles.act_speedmeterBox__txt}>
            Based on data of public companies
          </p>
        </div>
      </div>
    </div>
  )
}

export default SpeedoMeter
