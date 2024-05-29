import React from 'react'
import styles from './tabsdashboard.module.scss'
import DismissibleAlert from '../../../../Common/dismisbox'
import WarningIcon from '../../../../../../public/images/svg/warning.svg'

import Profile2 from '../Tabscontent/Profile/Profile2'
import TotalExperience from '../../../../../Components/DashboardLayout/Portfolio/totalExprience'
import CompanySize from '../../../../../Components/DashboardLayout/Portfolio/companySize'
import WorkExperience from '../../../../../Components/DashboardLayout/Portfolio/workExprience'
import axios from 'axios'
import { base_url } from '../../../../../pages/api/base'
import Achievements from '../../../../../Components/DashboardLayout/Portfolio/Achievements'

const Selected = (props: any) => {
  const { setLoading, searchParams } = props
  // const { setLoading } = props
  const isWithdrawn = props?.userData[0]?.shortlisted_status === 'Withdrawn'
  console.log(
    'raj',
    props.userData?.[0]?.user_experience?.[0]?.totalExperienceByUserId,
  )

  const companyInfo =
    props.userData?.[0]?.user_experience?.[0]?.totalExperienceByRole?.[0]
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

  return (
    <>
      {props.userData && props.userData?.length === 0 ? (
        <p className="d-flex justify-content-center align-items-center fw-semibold fs-32 mt-4 ">
          NO DATA FOUND
        </p>
      ) : (
        <>
          <DismissibleAlert
            title="To close your search,"
            title2="enter salary details and make the payment to initiate a new search."
            icon={WarningIcon}
          />
          <div className={`${styles['act-interview-grid']} col-md-12`}>
            <div
              className={`${styles['act-cardtab-content']} p-lg-4 pt-2 d-flex flex-column gap-4 mx-2`}
            >
              <Profile2
                user={props.userData?.reverse()}
                setLoading={setLoading}
              />
              <div
                className={` ${
                  isWithdrawn ? styles['act-profile-withdrawn'] : ''
                }`}
              >
                <TotalExperience
                  companiesData12={
                    props.userData?.[0]?.user_experience?.[0]
                      ?.totalExperienceByRole?.[0]
                  }
                />
              </div>
              {companyInfo && <CompanySize data={companySize} />}
              <div className="d-flex gap-2 align-items-stretch">
                <div className="w-50">
                  <WorkExperience
                    companiesData={
                      props.userData?.[0]?.user_experience?.[0]
                        ?.totalExperienceByUserId
                    }
                  />
                </div>
                <div className="w-50">
                  {options.length > 0 && (
                    <Achievements
                      achimentData={
                        props.userData?.[0]?.user_experience?.[0]
                          ?.totalExperienceByRole?.[0]?.userData?.[0]
                          ?.achivements
                      }
                      data={options}
                      userRole={userRole}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  )
}

export default Selected
