import React from 'react'
import PortfolioBanners from '../../Companydashboard/Portfolio/portfolioBanners'
import { useRemoveBodyBorder } from '../../Components/Common/Methods'
// import RolesList from '../../pages/companieslite/roleslist'

const Dashboard = () => {
  useRemoveBodyBorder()
  // const [showCompanyPortfolio, setShowCompanyPortfolio] = React.useState(false)
  // const handleViewCompanyPortfolio = () => {
  //   setShowCompanyPortfolio(true)
  // }
  return (
    <>
      <PortfolioBanners />
    </>
  )
}

export default Dashboard
