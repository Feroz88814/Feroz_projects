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

 const totalExprienceData = [
  { name: 'CityBase', companyType: 'Fintech, 2021-present', location: 'Buffalo, New York', experience: 1},
  { name: 'Tesla', companyType: 'Consulting,2021-present', location: 'Buffalo, New York', experience:  3},
  { name: 'Accenture', companyType: 'Auto Manufacture', location: 'Buffalo, New York', experience: 2},
  { name: 'IBM', companyType: 'Technology,2021-present', location: 'Buffalo, New York', experience: 1},
  { name: 'IBM', companyType: 'Technology,2021-present', location: 'Buffalo, New York', experience: 1},
  { name: 'IBM', companyType: 'Technology,2021-present', location: 'Buffalo, New York', experience: 1},
  { name: 'IBM', companyType: 'Technology,2021-present', location: 'Buffalo, New York', experience: 1},
  { name: 'IBM', companyType: 'Technology,2021-present', location: 'Buffalo, New York', experience: 1},
];

const workExprienceData = [
  { name: 'CityBase', companyType: 'Fintech', location: 'Buffalo, New York', experience: 2 },
  { name: 'Tesla', companyType: 'Consulting', location: 'Buffalo, New York', experience:  2},
  { name: 'Accenture', companyType: 'Auto Manufacture', location: 'Buffalo, New York', experience: 3},
  { name: 'IBM', companyType: 'Technology', location: 'Buffalo, New York', experience: 2 },
  // { name: 'IBM', companyType: 'Technology', location: 'Buffalo, New York', experience: 1 },
];

  return (
    <div>
      <DashboardLayout>
        <div className="act-bgasgray">
          <div className={`${styles['act-portfolio-container']}`}>
            <AuthorPanel />
            <TotalExprience companiesData12={totalExprienceData}   />
            <CompanySize />
            <div className={styles['act-grid2']}>
              <WorkExprience companiesData={workExprienceData}  />
              <Achievements />
            </div>
          </div>
        </div>
      </DashboardLayout>
    </div>
  )
}

export default Portfolio
