import React from 'react'
// import styles from '../../../DashboardLayout/dashboard/dashboard.module.scss';
import styles from '../../Companydashboard/dashboard/dashboard.module.scss'
// Functional Component Example
const HeadingComponent = ({ title, subTitle, chartTitle }: any) => {
  return (
    <>
      {subTitle ? (
        <h3 className="fs-20 fw-semibold mb-0">{title}</h3>
      ) : chartTitle ? (
        <h4 className={`${styles['act-charts-heading']} fw-semibold`}>
          {title}
        </h4>
      ) : (
        <h1 className="act-dashboard-heading fw-semibold">{title}</h1>
      )}
    </>
  )
}

export default HeadingComponent
