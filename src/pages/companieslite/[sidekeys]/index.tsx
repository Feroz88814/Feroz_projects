// pages/dashboard/[slug].js
import React from 'react'
// import dynamic from 'next/dynamic';
import { useRouter } from 'next/router'
// import Insights from '../../../Companydashboard/Insights'
// import DashboardLayout from '../../Components/DashboardLayout/DashboardLayout';
import Portfolio from '../../../Companydashboard/Portfolio'
import News from '../../../Companydashboard/News'
import Dashboard from '../../../Companydashboard/dashboard'
// import CompanyLayout from '../../../Companydashboard/dashboard/Commonpages'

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
