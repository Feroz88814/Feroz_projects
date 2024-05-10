// pages/dashboard/[slug].js
import React from 'react'
import dynamic from 'next/dynamic'
import { useRouter } from 'next/router'
const Insights = dynamic(
  () => import('../../Components/DashboardLayout/Insights'),
)
const Portfolio = dynamic(
  () => import('../../Components/DashboardLayout/Portfolio'),
)
const News = dynamic(() => import('../../Components/DashboardLayout/News'))
const Dashboard = dynamic(
  () => import('../../Components/DashboardLayout/dashboard'),
)
const Jobs = dynamic(() => import('../../Components/DashboardLayout/Jobs'))
const MyAccountExecutive = dynamic(
  () => import('../../Components/MyAccount/Executive'),
)
const Feedback = dynamic(
  () => import('../../Components/DashboardLayout/Jobs/Feedback'),
)
import { isuserLoggedIn } from '../../Components/Common/Methods'
import DashboardLayout from '../../Components/DashboardLayout/DashboardLayout'

const DashboardPage = () => {
  const router = useRouter()
  const { pageslug } = router.query

  React.useEffect(() => {
    if (!isuserLoggedIn()) {
      router.push('/login')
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

  return <DashboardLayout>{getPageContent()}</DashboardLayout>
}

export default DashboardPage
