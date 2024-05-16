import React from 'react'
import { useRouter } from 'next/router'
import Dashboard from '../../../Companydashboard/dashboard'
import Portfolio from '../../../Companydashboard/Portfolio'
import News from '../../../Companydashboard/News'
import MyAccountCompanies from '../../../Components/MyAccount/Companies'
import Companydashboard from '../../../Companydashboard'
import { Gatekeeper } from '../../../Components/Common/GateKeeper'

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

  return (
    <Gatekeeper>
      <Companydashboard>{getPageContent()}</Companydashboard>
    </Gatekeeper>
  )
}

export default DashboardPage
