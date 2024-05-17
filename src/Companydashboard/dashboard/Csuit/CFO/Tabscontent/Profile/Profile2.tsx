import React from 'react'
import ProfileHead from '../../Profilehead'
import styles from '../../Tabsdasboard/tabsdashboard.module.scss'
import TotalExprience from '../../Tabsdasboard/Totalexp'

const Profile2 = ({ user }: any) => {
  const isWithdrawn = user[0]?.shortlisted_status === 'Withdrawn'
  return (
    <div>
      <div
        className={`${styles['act-flex-inline']} ${
          isWithdrawn ? styles['act-profile-withdrawn'] : ''
        } `}
      >
        {user && user.length > 0 && (
          <ProfileHead
            imageMain={user && user[0]?.user_profile}
            title={user && user[0]?.user_name}
            subTitle={user && user[0]?.user_role}
            email={user && user[0]?.user_email}
            profileData1={user}
          />
        )}
      </div>
      <div
        className={`m-lg-4 mt-2 ${
          isWithdrawn ? styles['act-profile-withdrawn'] : ''
        }`}
      >
        {user && user.length > 0 && <TotalExprience companiesData12={user} />}
      </div>
    </div>
  )
}

export default Profile2
