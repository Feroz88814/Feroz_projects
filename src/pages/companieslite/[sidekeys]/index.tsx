import React from 'react'
import { useRouter } from 'next/router'
import Dashboard from '../../../Companydashboard/dashboard'
import Portfolio from '../../../Companydashboard/Portfolio'
import News from '../../../Companydashboard/News'
const DashboardPage = () => {
  const router = useRouter()
  const { sidekeys } = router.query

  // Logging for debugging
  console.log('router.query:', router.query)
  console.log('sidekeys:', sidekeys)

  const getPageContent = () => {
    switch (sidekeys) {
      case 'dashboard':
        return <Dashboard />
      case 'portfolio':
        return <Portfolio />
      case 'news':
        return <News />

      default:
        return <Dashboard />
    }
  }

  return <>{getPageContent()}</>
}

export default DashboardPage
