import React from 'react'
import styles from '../../../Components/Common/SpeedMeter/chart.module.scss'
import dynamic from 'next/dynamic'
import { CommonContext } from '../GlobalContext'

interface SpeedoMeterProps {
  dataSet?: any
  containerId?: string
  title?: string
  errorLabel?: boolean
}
const AnimatedGaugeChart = dynamic(() => import('./AnimatedGaugeChart'), {
  ssr: false,
  loading: () => <h1 className="act-textgradient--slide">Loading...</h1>,
})

const SpeedoMeter: React.FC<SpeedoMeterProps> = ({
  dataSet,
  title,
  errorLabel,
}: any) => {
  const { userDetails } = React.useContext(CommonContext)
  return (
    <>
      <div className={styles.act_chartBox}>
        <div className={`${styles.act_chartBox__inner} text-center`}>
          <h2 className={styles.act_chartBox__heading}>{title}</h2>
          <div>
            {dataSet !== undefined ? (
              <AnimatedGaugeChart
                dataSet={dataSet}
                containerId="chartId"
                errorLabel={errorLabel}
                title={title}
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
      {title === 'Annual Base Salary' &&
        userDetails?.user_type === 'CLevelSuccessor' && (
          <p className="text-center">
            Current comparision with C-level-executives. Successor comparision
            will be available soon
          </p>
        )}
    </>
  )
}

export default SpeedoMeter
