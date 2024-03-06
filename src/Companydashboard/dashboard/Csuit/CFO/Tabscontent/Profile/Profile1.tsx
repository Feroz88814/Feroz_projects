import React from 'react'
import ProfileHead from '../../Profilehead'
import styles from '../../Tabsdasboard/tabsdashboard.module.scss'
import TotalExprience from '../../Tabsdasboard/Totalexp'

const Profile1 = () => {
  return (
    <div>
      <div className={`${styles['act-flex-inline']} mb-md-4`}>
        <ProfileHead
          title="James Chapman"
          subTitle="Chief Financial Officer"
          email="jameschapman@meditech.org"
        />
      </div>
      <div className="m-4">
        <TotalExprience />
      </div>
    </div>
  )
}

export default Profile1
