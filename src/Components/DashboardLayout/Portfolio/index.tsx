import React, { useEffect, useState } from 'react'
import DashboardLayout from '../DashboardLayout'
import AuthorPanel from './authorPanel'
import TotalExprience from './totalExprience'
import CompanySize from './companySize'
import Achievements from './Achievements'
import WorkExprience from './workExprience'
import styles from './portfolio.module.scss'
import {
  companySizeData,
  getPortfolioexperience,
} from '../../../pages/api/dashboard'
import { getUserType } from '../../../pages/api/onboarding'
import axios from 'axios'
import { base_url } from '../../../pages/api/base'

const Portfolio = () => {
  const userDetails = getUserType('userDetails')

  const [companySize, setCompanySize] = useState<any>()
  const [achimentData, setAchievementData] = useState<any>()
  const [role, setRole] = useState()
  const [options, setOptions] = React.useState<any>([])
  const [workExp, setWorkExp] = useState<any>([])

  useEffect(() => {
    companySizeData()
      .then((res: any) => {
        const role = res.data.data.filter(
          (item: any) =>
            item.answer_type === 'cRole' || item.answer_type === 'myManager',
        )
        const achieve_Data = res.data.data.filter(
          (item: any) => item.answer_type === 'topAcheivement',
        )
        setRole(role)
        setAchievementData(achieve_Data)
        setCompanySize(res?.data?.data)
      })
      .catch((error) => console.log('error', error))

    getPortfolioexperience().then((res: any) => {
      console.log(res, 'resresres')
      setWorkExp(res?.data?.data)
    })
  }, [])
  React.useEffect(() => {
    axios
      .post(base_url + '/csute-onboarding-eighty', {
        csutes: ['ceo'],
      })
      .then((res: any) => {
        const findOptions: any = res?.data?.data?.filter(
          (itm: any) => itm.keyAttr === 'my-top-three-achievements',
        )
        setOptions(findOptions)
      })
      .catch((err: any) => alert(err.message))
  }, [])

  console.log('companySize', options)
  console.log(workExp, 'workExpworkExp')
  return (
    <div>
      <DashboardLayout>
        <div className="act-bgasgray">
          <div className={`${styles['act-portfolio-container']}`}>
            <AuthorPanel data={userDetails} role={role} />
            {workExp && (
              <TotalExprience
                companiesData12={workExp?.[0]?.totalExperienceByRole?.[0]}
              />
            )}
            <CompanySize data={companySize} />
            <div className={styles['act-grid2']}>
              {workExp && (
                <WorkExprience
                  companiesData={workExp?.[0]?.totalExperienceByUserId}
                />
              )}
              <Achievements
                achimentData={achimentData?.[0]?.answers}
                data={options}
              />
            </div>
          </div>
        </div>
      </DashboardLayout>
    </div>
  )
}

export default Portfolio
