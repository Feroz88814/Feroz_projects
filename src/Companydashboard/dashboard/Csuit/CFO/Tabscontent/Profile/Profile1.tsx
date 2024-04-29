import React from 'react'
import ProfileHead from '../../Profilehead'
// import styles from '../../Tabsdasboard/tabsdashboard.module.scss';
import TotalExprience from '../../Tabsdasboard/Totalexp'

const Profile1 = ({ user, activeTab }: any) => {
  const filteredUserData =
    user &&
    user.filter((userData: any) => userData.shortlisted_id === activeTab)

    return (
    <div>
      {filteredUserData && filteredUserData.length > 0 && (
        <>
          <div>
            {filteredUserData && filteredUserData.length > 0 && (
              <ProfileHead
                imageMain={
                  filteredUserData && filteredUserData[0]?.user_profile
                }
                title={filteredUserData && filteredUserData[0]?.user_name}
                subTitle={filteredUserData && filteredUserData[0]?.user_role}
                email={filteredUserData && filteredUserData[0]?.user_email}
                profileData1={filteredUserData}
              />
            )}
          </div>
          <div className="m-lg-4 mt-2">
            {filteredUserData && filteredUserData.length > 0 && (
              <TotalExprience companiesData12={filteredUserData} />
            )}
          </div>
        </>
      )}
    </div>
  )
}

export default Profile1
