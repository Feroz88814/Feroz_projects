import React from 'react'
import styles from './portfolio.module.scss'

const AuthorPanel = (props: any) => {
  const { data } = props
  return (
    <>
      {' '}
      <div className="act-panel act-panel--shadow">
        <h4
          className={`act-lettrspace1 ${styles['act-panelheading']} mb-1 fw-semibold`}
        >
          About {data?.company_name}
        </h4>
        <p className="fs-18 txt-gray-40 fw-medium act-lettrspace1 mt-4 text-break">
          {data?.about_redback_networks ? data?.about_redback_networks : '---'}
        </p>
      </div>
    </>
  )
}

export default AuthorPanel
