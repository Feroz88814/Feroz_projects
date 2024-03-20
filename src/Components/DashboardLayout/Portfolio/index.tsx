import React from 'react'
import DashboardLayout from '../DashboardLayout'
import AuthorPanel from './authorPanel'
import TotalExprience from './totalExprience'
import CompanySize from './companySize'
import Achievements from './Achievements'
import WorkExprience from './workExprience'
import styles from './portfolio.module.scss'

const Portfolio = () => {
 console.log('Rendering Insights')

 const companiesData12 = [
  { name: 'CityBase', companyType: 'Fintech', location: 'Buffalo, New York', experience: 0 },
  { name: 'Tesla', companyType: 'Consulting', location: 'Buffalo, New York', experience:  1},
  { name: 'Accenture', companyType: 'Auto Manufacture', location: 'Buffalo, New York', experience: 3},
  { name: 'IBM', companyType: 'Technology', location: 'Buffalo, New York', experience: 2 },
];

const companiesData = [
  { name: 'CityBase', companyType: 'Fintech', location: 'Buffalo, New York', experience: 0 },
  { name: 'Tesla', companyType: 'Consulting', location: 'Buffalo, New York', experience:  5},
  { name: 'Accenture', companyType: 'Auto Manufacture', location: 'Buffalo, New York', experience: 3},
  { name: 'IBM', companyType: 'Technology', location: 'Buffalo, New York', experience: 2 },
];

  return (
    <div>
      <DashboardLayout>
        <div className="act-bgasgray">
          <div className={`${styles['act-portfolio-container']}`}>
            <AuthorPanel />
            <TotalExprience companiesData12={companiesData12}   />
            <CompanySize />
            <div className={styles['act-grid2']}>
              <WorkExprience companiesData={companiesData}  />
              <Achievements />
            </div>
          </div>
        </div>
      </DashboardLayout>
    </div>
  )
}

export default Portfolio
