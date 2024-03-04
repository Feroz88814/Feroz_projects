import React from 'react'
import ProfileHead from '../../Profilehead'
import styles from '../../Tabsdasboard/tabsdashboard.module.scss'
import TotalExprience from '../../Tabsdasboard/Totalexp'

const Profile2 = () => {
  return (
    <div>
      <div className={`${styles['act-flex-inline']} mb-md-4`}>
        <ProfileHead
          title="Ana Alvarez"
          subTitle="CFO at Atlantic Skills"
          email="jameschapman@meditech.org"
        />
      </div>
      <div className="m-4">
        <TotalExprience />
      </div>
    </div>
  )
}

export default Profile2
