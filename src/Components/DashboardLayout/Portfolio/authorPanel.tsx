import React from 'react'
import styles from './portfolio.module.scss'

const AuthorPanel = () => {
  return (
    <div className='act-panel act-panel--shadow'>
      <h4 className={`act-lettrspace1 ${styles['act-panelheading']} mb-1 fw-semibold`}>Alex Tuner</h4>
      <p className='fs-20 txt-gray-40 fw-medium act-lettrspace1'>Chief Financial Officer</p>
    </div>
  )
}

export default AuthorPanel;