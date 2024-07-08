import React from 'react'
import styles from '../../Companydashboard/dashboard/dashboard.module.scss'
import { useWindowSize } from '../../Components/Common/Methods'
const HeadingComponent = ({ title, subTitle, crole }: any) => {
  // const lines = title.split('\n')
  const { width } = useWindowSize()
  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold
  return (
    <>
      {subTitle ? (
        <>
          <h1 className={`act-dashboard-heading fw-semibold ${styles.title_css_mb}`}>{title}</h1>
          <p>{subTitle}</p>
        </>
      ) : (
        <div className="d-flex gap-1 align-items-center">
          <h1 className="act-dashboard-heading fs-26 fw-semibold">{title}</h1>
          {crole && (
           !isDesktop ? <h6 className={`${styles.__role_title} fs-16 text-center mx-md-4 `}>
              { (() => {
                const start = crole.indexOf('(');
                const end = crole.indexOf(')');
                return start !== -1 && end !== -1 ? crole.substring(start + 1, end) : '';
              })()}
            </h6> : <h6 className={`${styles.__role_title} fs-16 text-center mx-md-4 `}>{crole}</h6>
          )}
        </div>
      )}
    </>
  )
}

export default HeadingComponent
