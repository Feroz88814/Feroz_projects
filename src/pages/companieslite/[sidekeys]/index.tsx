import React from 'react'
import { useRouter } from 'next/router'
import Dashboard from '../../../Companydashboard/dashboard'
import Portfolio from '../../../Companydashboard/Portfolio'
import News from '../../../Companydashboard/News'
import MyAccountCompanies from '../../../Components/MyAccount/Companies'
import Companydashboard from '../../../Companydashboard'

const DashboardPage = () => {
  const router = useRouter()
  const { sidekeys } = router.query

  const getPageContent = () => {
    switch (sidekeys) {
      case 'dashboard':
        return <Dashboard />
      case 'portfolio':
        return <Portfolio />
      case 'news':
        return <News />
      case 'account':
        return <MyAccountCompanies />

      default:
        return <Dashboard />
    }
  }

  return <Companydashboard>{getPageContent()}</Companydashboard>
}

export default DashboardPage
