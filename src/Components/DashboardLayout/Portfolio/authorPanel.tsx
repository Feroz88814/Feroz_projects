import React from 'react'
import styles from './portfolio.module.scss'

const AuthorPanel = (props: any) => {
  const { data, role } = props
  const userDeatils = data ? JSON.parse(data) : ''
  return (
    <div className="act-panel act-panel--shadow">
      <h4
        className={`act-lettrspace1 ${styles['act-panelheading']} mb-1 fw-semibold`}
      >
        {userDeatils?.first_name}
      </h4>
      <p className="fs-20 txt-gray-40 fw-medium act-lettrspace1">
        {userDeatils?.user_type !== 'CEO'
          ? role?.[0]?.answers
          : userDeatils?.user_type}
      </p>
    </div>
  )
}

export default AuthorPanel
