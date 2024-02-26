import React from 'react'
// import styles from '../../../DashboardLayout/dashboard/dashboard.module.scss';
// import styles from '../../Companydashboard/dashboard/dashboard.module.scss'
// Functional Component Example
const HeadingComponent = ({ title, subTitle }: any) => {
  return (
    <>
      {subTitle ? (
        <>
          <h1 className="act-dashboard-heading fw-semibold">{title}</h1>
          <p>{subTitle}</p>
        </>
      ) : (
        <h1 className="act-dashboard-heading fw-semibold">{title}</h1>
      )}
    </>
  )
}

export default HeadingComponent
