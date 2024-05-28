import React from 'react'
import ProfileHead from '../../Profilehead'
import styles from '../../Tabsdasboard/tabsdashboard.module.scss'
import TotalExprience from '../../../../../../Components/DashboardLayout/Portfolio/totalExprience'
// import TotalExprience from '../../Tabsdasboard/Totalexp'

const Profile1 = ({ filteredUserData, setLoading }: any) => {
  const isWithdrawn = filteredUserData[0]?.shortlisted_status === 'Withdrawn'
  console.log('raj', filteredUserData)
  return (
    <div>
      {filteredUserData && filteredUserData.length > 0 && (
        <>
          <div
            className={`${isWithdrawn ? styles['act-profile-withdrawn'] : ''}`}
          >
            {filteredUserData && filteredUserData.length > 0 && (
              <ProfileHead
                imageMain={
                  filteredUserData && filteredUserData[0]?.user_profile
                }
                title={filteredUserData && filteredUserData[0]?.user_name}
                subTitle={filteredUserData && filteredUserData[0]?.user_role}
                email={filteredUserData && filteredUserData[0]?.user_email}
                profileData1={filteredUserData}
                setLoading={setLoading}
              />
            )}
          </div>
          <div
            className={`m-lg-4 mt-2 ${
              isWithdrawn ? styles['act-profile-withdrawn'] : ''
            }`}
          >
            {filteredUserData && filteredUserData.length > 0 && (
              <TotalExprience
                companiesData12={
                  filteredUserData?.[0]?.user_experience?.[1]?.totalExperienceByUserId
                    // .totalExperienceByRole?.[0] 
                }
              />
            )}
          </div>
        </>
      )}
    </div>
  )
}

export default Profile1
