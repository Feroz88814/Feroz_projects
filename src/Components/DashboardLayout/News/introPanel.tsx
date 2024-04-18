import React from 'react'
import styles from './News.module.scss'
import { formattedDate } from '../../../Companydashboard/News/introPanel'

const IntroPanel = () => {
  return (
    <div className="act-panel act-panel--shadow">
      <span
        className={`${styles['act-paneldate']} fs-20 txt-blue-50 fw-medium`}
      >
        {formattedDate}
      </span>
      <h4 className={`${styles['act-panel-leadtxt']} fw-semibold mt-md-2 mb-0`}>
        Good day, John!
      </h4>
    </div>
  )
}

export default IntroPanel
