import React from 'react'
import DashboardLayout from '../../Companydashboard'
import ProfileCard from './profileCard'
import AboutNetwork from './aboutNetwork'
import CompanyDetails from '../../Companydashboard/Portfolio/companyDetails'
import styles from './portfolio.module.scss'

const Portfolio = () => {
  return (
    <div>
      <DashboardLayout>
        <div className="act-bgasgray">
          <div className={`${styles['act-portfolio-container']}`}>
            <ProfileCard />
            <AboutNetwork />
            <CompanyDetails />
          </div>
        </div>
      </DashboardLayout>
    </div>
  )
}

export default Portfolio
