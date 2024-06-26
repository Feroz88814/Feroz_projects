import React, { useState } from 'react'
import ProfileHead from '../../Profilehead'
import styles from '../../Tabsdasboard/tabsdashboard.module.scss'
import TotalExprience from '../../../../../../Components/DashboardLayout/Portfolio/totalExprience'
import CompanySize from '../../../../../../Components/DashboardLayout/Portfolio/companySize'
import WorkExperience from '../../../../../../Components/DashboardLayout/Portfolio/workExprience'
import axios from 'axios'
import { base_url } from '../../../../../../pages/api/base'
import Achievements from '../../../../../../Components/DashboardLayout/Portfolio/Achievements'
import { useWindowSize } from '../../../../../../Components/Common/Methods'
// import TotalExprience from '../../Tabsdasboard/Totalexp'

const Profile1 = ({ filteredUserData, setLoading, searchParams, onTabChange }: any) => {
  const [show, setShow] = useState(false)
  const isWithdrawn = filteredUserData[0]?.shortlisted_status === 'Withdrawn'
  const companyInfo =
    filteredUserData?.[0]?.user_experience?.[0]?.totalExperienceByRole?.[0]
      ?.userData?.[0]

  const companySize = {
    revenue: companyInfo?.revenue,
    employees: companyInfo?.number_of_employees,
    teamSize: companyInfo?.team_size,
    directTeam: companyInfo?.direct_team_size,
  }

  const [options, setOptions] = React.useState<any>([])
  const [userRole, setUserRole] = React.useState<any>()

  React.useEffect(() => {
    axios
      .post(base_url + '/csute-onboarding-eighty', {
        csutes: ['ceo'],
      })
      .then((res: any) => {
        const findOptions: any = res?.data?.data?.filter(
          (itm: any) => itm.keyAttr === 'my-top-three-achievements',
        )
        const role = searchParams?.candidate_role
        const checkRole =
          role === 'CEO' ? 'Chief Executive Officer (CEO)' : role

        setUserRole(checkRole)
        setOptions(findOptions)
      })
      .catch((err: any) => alert(err.message))
  }, [])
  const { width } = useWindowSize()
  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold
  const handleClick = () => {
    if (!isDesktop) {
      setShow(!show);
    }
  }

  return (
    <div>
      {filteredUserData && filteredUserData.length > 0 && (
        <>
          <div
            className={`${isWithdrawn ? styles['act-profile-withdrawn'] : ''}`}
            onClick={handleClick}
            style={{ cursor: !isDesktop ? 'pointer' : 'default' }}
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
                onTabChange={onTabChange}

              />
            )}
          </div>
          {(show || isDesktop) && <div
            className={`d-flex flex-column gap-3 m-lg-4 mt-2 ${isWithdrawn ? styles['act-profile-withdrawn'] : ''
              }`}
          >
            {filteredUserData && filteredUserData.length > 0 && (
              <TotalExprience
                companiesData12={
                  filteredUserData?.[0]?.user_experience?.[0]
                    ?.totalExperienceByRole?.[0]
                }
              />
            )}
            {companyInfo && <CompanySize data={companySize} />}
            <WorkExperience
              companiesData={
                filteredUserData?.[0]?.user_experience?.[0]
                  ?.totalExperienceByUserId
              }
            />
            {options.length > 0 && (
              <Achievements
                achimentData={
                  filteredUserData?.[0]?.user_experience?.[0]
                    ?.totalExperienceByRole?.[0]?.userData?.[0]?.achivements
                }
                data={options}
                userRole={userRole}
              />
            )}
          </div>}
        </>
      )}
    </div>
  )
}

export default Profile1
