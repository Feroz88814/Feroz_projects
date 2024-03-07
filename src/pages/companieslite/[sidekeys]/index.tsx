import React from 'react'
import { useRouter } from 'next/router'
import Dashboard from '../../../Companydashboard/dashboard'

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

      default:
        return <Dashboard />
    }
  }

  return <>{getPageContent()}</>
}

export default DashboardPage
