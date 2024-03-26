// pages/dashboard/[slug].js
import React from 'react'
// import dynamic from 'next/dynamic';
import { useRouter } from 'next/router'
import Insights from '../../Components/DashboardLayout/Insights'
// import DashboardLayout from '../../Components/DashboardLayout/DashboardLayout';
import Portfolio from '../../Components/DashboardLayout/Portfolio'
import News from '../../Components/DashboardLayout/News'
import Dashboard from '../../Components/DashboardLayout/dashboard'
import Jobs from '../../Components/DashboardLayout/Jobs'
import MyAccountExecutive from '../../Components/MyAccount/Executive'
import { isuserLoggedIn } from '../../Components/Common/Methods'
import Feedback from '../../Components/DashboardLayout/Jobs/Feedback'

const DashboardPage = () => {
  const router = useRouter()
  const { pageslug } = router.query

  React.useEffect(() => {
    if (!isuserLoggedIn()) {
      router.push('/')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const getPageContent = () => {
    switch (pageslug) {
      case 'insights':
        return <Insights />
      case 'portfolio':
        return <Portfolio />
      case 'news':
        return <News />
      case 'jobs':
        return <Jobs />
      case 'account':
        return <MyAccountExecutive />
      case 'feedback':
        return <Feedback />
      default:
        return <Dashboard />
    }
  }

  return <>{getPageContent()}</>
}

export default DashboardPage
