import React from 'react'
import styles from '../../Companydashboard/dashboard/dashboard.module.scss'
const HeadingComponent = ({ title, subTitle, crole }: any) => {
  // const lines = title.split('\n')
  return (
    <>
      {subTitle ? (
        <>
          <h1 className="act-dashboard-heading fw-semibold">{title}</h1>
          <p>{subTitle}</p>
        </>
      ) : (
        <div className="d-flex gap-1">
          <h1 className="act-dashboard-heading fs-26 fw-semibold">{title}</h1>
          {crole && (
            <h6 className={`${styles.__role_title} fs-16 text-center mx-md-4 `}>{crole}</h6>
          )}
        </div>
      )}
    </>
  )
}

export default HeadingComponent
