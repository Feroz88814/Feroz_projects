import React from 'react'
import styles from './portfolio.module.scss'
import { CapitalizeFirstLetter } from '../../Common/Methods'

const AuthorPanel = (props: any) => {
  const { data, role } = props
  const userDeatils = data ? JSON.parse(data) : ''
  const lastName = userDeatils.last_name !== null ? userDeatils.last_name : ''
  return (
    <div className="act-panel act-panel--shadow">
      <h4
        className={`act-lettrspace1 ${styles['act-panelheading']} mb-1 fw-semibold`}
      >
        {CapitalizeFirstLetter(userDeatils?.first_name) +
          ' ' +
          CapitalizeFirstLetter(lastName)}
      </h4>
      <p className="fs-20 txt-gray-40 fw-medium act-lettrspace1">{role}</p>
    </div>
  )
}

export default AuthorPanel
