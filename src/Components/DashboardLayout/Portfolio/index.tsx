import React, { useEffect, useState } from 'react'
import DashboardLayout from '../DashboardLayout'
import AuthorPanel from './authorPanel'
import TotalExprience from './totalExprience'
import CompanySize from './companySize'
import Achievements from './Achievements'
import WorkExprience from './workExprience'
import styles from './portfolio.module.scss'
import { companySizeData } from '../../../pages/api/dashboard'
import { getUserType } from '../../../pages/api/onboarding'
import axios from 'axios'
import { base_url } from '../../../pages/api/base'

const totalExprienceData = [
  {
    name: 'CityBase',
    companyType: 'Fintech, 2021-present',
    location: 'Buffalo, New York',
    experience: 1,
  },
  {
    name: 'Tesla',
    companyType: 'Consulting,2021-present',
    location: 'Buffalo, New York',
    experience: 3,
  },
  {
    name: 'Accenture',
    companyType: 'Auto Manufacture',
    location: 'Buffalo, New York',
    experience: 2,
  },
  {
    name: 'IBM',
    companyType: 'Technology,2021-present',
    location: 'Buffalo, New York',
    experience: 1,
  },
  {
    name: 'IBM',
    companyType: 'Technology,2021-present',
    location: 'Buffalo, New York',
    experience: 1,
  },
  {
    name: 'IBM',
    companyType: 'Technology,2021-present',
    location: 'Buffalo, New York',
    experience: 1,
  },
  {
    name: 'IBM',
    companyType: 'Technology,2021-present',
    location: 'Buffalo, New York',
    experience: 1,
  },
  {
    name: 'IBM',
    companyType: 'Technology,2021-present',
    location: 'Buffalo, New York',
    experience: 1,
  },
]

const workExprienceData = [
  {
    name: 'CityBase',
    companyType: 'Fintech',
    location: 'Buffalo, New York',
    experience: 2,
  },
  {
    name: 'Tesla',
    companyType: 'Consulting',
    location: 'Buffalo, New York',
    experience: 2,
  },
  {
    name: 'Accenture',
    companyType: 'Auto Manufacture',
    location: 'Buffalo, New York',
    experience: 3,
  },
  {
    name: 'IBM',
    companyType: 'Technology',
    location: 'Buffalo, New York',
    experience: 2,
  },
  // { name: 'IBM', companyType: 'Technology', location: 'Buffalo, New York', experience: 1 },
]

const Portfolio = () => {
  const userDetails = getUserType('userDetails')

  const [companySize, setCompanySize] = useState<any>()
  const [achimentData, setAchievementData] = useState<any>()
  const [role, setRole] = useState()
  const [options, setOptions] = React.useState<any>([])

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
        console.log(achieve_Data, 'achieve_Dataachieve_Dataachieve_Data')
        setAchievementData(achieve_Data)
        setCompanySize(res?.data?.data)
      })
      .catch((error) => console.log('error', error))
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

  return (
    <div>
      <DashboardLayout>
        <div className="act-bgasgray">
          <div className={`${styles['act-portfolio-container']}`}>
            <AuthorPanel data={userDetails} role={role} />
            <TotalExprience companiesData12={totalExprienceData} />
            <CompanySize data={companySize} />
            <div className={styles['act-grid2']}>
              <WorkExprience companiesData={workExprienceData} />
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
