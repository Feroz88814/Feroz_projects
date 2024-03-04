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
  return (
    <div>
      <DashboardLayout>
        <div className="act-bgasgray hv-100">
          <div className={`${styles['act-portfolio-container']}`}>
            <AuthorPanel />
            <TotalExprience expereience="8" companiesWorked="3" />
            <CompanySize />
            <div className={styles['act-grid2']}>
              <WorkExprience />
              <Achievements />
            </div>
          </div>
        </div>
      </DashboardLayout>
    </div>
  )
}

export default Portfolio
