import React from 'react'
import styles from './tabsdashboard.module.scss'
import Content1 from '../Tabscontent/Profile/Profile1'
import DismissibleAlert from '../../../../Common/dismisbox'
import WarningIcon from '../../../../../../public/images/svg/warning.svg'

const Selected = (props: any) => {
  console.log('--6---', props.data)

  return (
    <>
      <DismissibleAlert
        title="To close your search,"
        title2="enter salary details and make the payment to initiate a new search."
        icon={WarningIcon}
      />
      <div className={`${styles['act-interview-grid']} col-md-12`}>
        <div className={`${styles['act-cardtab-content']}`}>
          <Content1 />
        </div>
      </div>
    </>
  )
}

export default Selected
