import React from 'react'
import DashboardLayout from '../../Companydashboard'
import ProfileCard from './profileCard'
import AboutNetwork from './aboutNetwork'
import CompanyDetails from '../../Companydashboard/Portfolio/companyDetails'
import styles from './portfolio.module.scss'
import { getPortfolio } from '../../pages/api/companiesLite'

const Portfolio = () => {
  const [proData, setProddata] = React.useState()
  React.useEffect(() => {
    getPortfolio().then((res: any) => {
      setProddata(res?.data?.data?.[0])
    })
  }, [])
  return (
    <div>
      <DashboardLayout>
        <div className="act-bgasgray">
          <div className={`${styles['act-portfolio-container']}`}>
            <ProfileCard data={proData} />
            <AboutNetwork data={proData} />
            <CompanyDetails data={proData} />
          </div>
        </div>
      </DashboardLayout>
    </div>
  )
}

export default Portfolio
