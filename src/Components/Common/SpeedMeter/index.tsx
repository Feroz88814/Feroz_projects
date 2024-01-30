import React from 'react'
import styles from '../../../Components/Common/SpeedMeter/speedmeter.module.scss'
// import SpeedometerGuage from '../SpeedometerGuage'

interface SpeedoMeterProps {}

const SpeedoMeter: React.FC<SpeedoMeterProps> = ({}) => {
  return (
    <div className={styles.act_speedmeterBox}>
      <div className={`${styles.act_speedmeterBox__inner} text-center`}>
        <h2 className={styles.act_speedmeterBox__heading}>
          Size of your company By Revenue
        </h2>
        <div>
          {/* <div className="guage guage--reverse" data-move-to="45">
            <svg
              role="presentation"
              className="guage__graphic"
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 160 100"
            >
              <defs>
                <linearGradient id="guageGradient">
                  <stop offset="0%" stop-color="#b90b01" stop-opacity="1" />
                  <stop offset="40%" stop-color="#fe6257" stop-opacity="1" />
                </linearGradient>
              </defs>

              <g>
                <path
                  className="guage__track"
                  fill="#FFFFFF"
                  stroke="#000000"
                  stroke-width="10"
                  stroke-linecap="round"
                  d="M 20 80 C 20 0, 140 0, 140 80"
                />
                <path
                  className
                  ="guage__meter"
                  fill="#FFFFFF"
                  stroke="url(#guageGradient)"
                  stroke-width="10"
                  stroke-linecap="round"
                  d="M 20 80 C 20 0, 140 0, 140 80"
                />
              </g>
            </svg>
          </div> */}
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
