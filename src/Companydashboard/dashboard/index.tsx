import React from 'react'
// import DashboardLayout from '../../Companydashboard'
import HeadingComponent from '../Common/Title'
import styles from './dashboard.module.scss'
import PortfolioBanners from '../../Companydashboard/Portfolio/portfolioBanners'
import NewSearch from './newsearch'
import dynamic from 'next/dynamic'

const DashboardLayout = dynamic(
  () => {
    return import('../../Companydashboard')
  },
  { ssr: false },
)
const Dashboard = () => {
  const [showCompanyPortfolio, setShowCompanyPortfolio] = React.useState(false)
  const handleViewCompanyPortfolio = () => {
    setShowCompanyPortfolio(true)
  }
  return (
    <div>
      <DashboardLayout>
        {showCompanyPortfolio ? (
          <>
            <div className={`${styles['act-list-head']} px-5`}>
              <div className={styles['act-dashboard-content']}>
                <HeadingComponent title="Current Search" />
              </div>
            </div>
            <NewSearch />
          </>
        ) : (
          <PortfolioBanners newSearchPage={handleViewCompanyPortfolio} />
        )}
      </DashboardLayout>
    </div>
  )
}

export default Dashboard
