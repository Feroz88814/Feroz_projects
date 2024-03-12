import React from 'react'
import styles from './portfolio.module.scss'

const AuthorPanel = () => {
  return (
    <>
      {' '}
      <div className="act-panel act-panel--shadow">
        <h4
          className={`act-lettrspace1 ${styles['act-panelheading']} mb-1 fw-semibold`}
        >
          About Redback Networks
        </h4>
        <p className="fs-18 txt-gray-40 fw-medium act-lettrspace1 mt-4">
          Redback Networks provided hardware and software used by Internet
          service providers to manage broadband services. The company&spos;s
          products included the SMS, SmartEdge, and SmartMetro product lines. In
          January 2007, the company was acquired by Ericsson
        </p>
      </div>
    </>
  )
}

export default AuthorPanel
