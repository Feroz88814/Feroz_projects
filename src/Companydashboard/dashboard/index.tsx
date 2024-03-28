import React from 'react'

import PortfolioBanners from '../../Companydashboard/Portfolio/portfolioBanners'
import RolesList from '../../pages/companieslite/roleslist'
import DashboardLayout from '../../Components/DashboardLayout/DashboardLayout'
const Dashboard = () => {
  const [showCompanyPortfolio, setShowCompanyPortfolio] = React.useState(false)
  const handleViewCompanyPortfolio = () => {
    setShowCompanyPortfolio(true)
  }
  return (
    <div>

      {showCompanyPortfolio ? (
        <>
          <RolesList />
        </>
      ) : (
        <DashboardLayout>
          <PortfolioBanners newSearchPage={handleViewCompanyPortfolio} />
        </DashboardLayout>
      )}

    </div>
  )
}

export default Dashboard
