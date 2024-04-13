import React from 'react'
import PortfolioBanners from '../../Companydashboard/Portfolio/portfolioBanners'
import RolesList from '../../pages/companieslite/roleslist'

const Dashboard = () => {
  const [showCompanyPortfolio, setShowCompanyPortfolio] = React.useState(false)
  const handleViewCompanyPortfolio = () => {
    setShowCompanyPortfolio(true)
  }
  return (
    <>
      {showCompanyPortfolio ? (
       
          <RolesList />
       
      ) : (
        <PortfolioBanners newSearchPage={handleViewCompanyPortfolio} />
      )}
    </>
  )
}

export default Dashboard
