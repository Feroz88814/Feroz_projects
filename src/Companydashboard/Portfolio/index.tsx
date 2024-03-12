import React, { useState } from 'react'
import DashboardLayout from '../../Companydashboard'
import ProfileCard from './profileCard'
import AboutNetwork from './aboutNetwork'
import CompanyDetails from '../../Companydashboard/Portfolio/companyDetails'
import PortfolioBanners from '../../Companydashboard/Portfolio/portfolioBanners'
import styles from './portfolio.module.scss'

const Portfolio = () => {
  const [showCompanyPortfolio, setShowCompanyPortfolio] = useState(false)

  const handleViewCompanyPortfolio = () => {
    // Set the state to hide PortfolioBanners and show CompanyPortfolio
    setShowCompanyPortfolio(true)
  }

  return (
    <div>
      <DashboardLayout>
        {showCompanyPortfolio ? (
          <div className="act-bgasgray">
            <div className={`${styles['act-portfolio-container']}`}>
              <ProfileCard />
              <AboutNetwork />
              <CompanyDetails />
            </div>
          </div>
        ) : (
          <PortfolioBanners
            onViewCompanyPortfolio={handleViewCompanyPortfolio}
          />
        )}
      </DashboardLayout>
    </div>
  )
}

export default Portfolio
