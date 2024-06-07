import React from 'react'
import styles from '.././../../Components/Common/SpeedMeter/chart.module.scss'
import dynamic from 'next/dynamic'
const BarChart = dynamic(() => import('./BarChart'), { ssr: false })

const BarGraph = ({ value, min, max, heading, units, errorLabel }: any) => {
  console.log(value, 'valuevaluevaluevaluevalue')
  return (
    <div className={styles.act_chartBox}>
      <div className={`${styles.act_chartBox__inner} text-center`}>
        <h2 className={styles.act_chartBox__heading}>{heading}</h2>
        <div>
          {value !== undefined ? (
            <BarChart
              containerId="chartId"
              value={value}
              min={min}
              max={max}
              units={units}
              errorLabel={errorLabel}
            />
          ) : (
            <h3
              style={{ width: '360px', height: '300px', padding: '3rem 0' }}
              className="act-textgradient--slide"
            >
              Loading...
            </h3>
          )}
          <p className={styles.act_chartBox__txt}>
            Based on data of public companies
          </p>
        </div>
      </div>
    </div>
  )
}

export default BarGraph
