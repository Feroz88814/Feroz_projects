// pages/dashboard/[slug].js
import React, { useState } from 'react'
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
const SalaryComparison = dynamic(
  () => import('../../Salarycomparison/Mainform'),
)
import { isuserLoggedIn } from '../../Components/Common/Methods'
import DashboardLayout from '../../Components/DashboardLayout/DashboardLayout'
import { getExecNews } from '../api/dashboard'
import RoleBenchmarked from '../../Salarycomparison/RoleBenchmarked'


const DashboardPage = () => {
  const router = useRouter()
  const { pageslug } = router.query
  const [newMsg, setnewMsg] = useState<any>()
  const [cardData, setCardData] = useState<any[]>([])
  const [loader, setLoader] = useState<any>(true)
  React.useEffect(() => {
    if (!isuserLoggedIn()) {
      router.push('/login')
    } else {
      getExecNews().then((res) => {
        setCardData(res?.data?.data)
        const notify = cardData?.filter((va: any) => va.read_status === false)
        setLoader(false)
        setnewMsg(notify?.length)
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loader, pageslug])

  const getPageContent = () => {
    switch (pageslug) {
      case 'insights':
        return <Insights />
      case 'portfolio':
        return <Portfolio />
      case 'news':
        return cardData && <News cardData={cardData} setLoader={setLoader} />
      case 'jobs':
        return <Jobs />
      case 'account':
        return <MyAccountExecutive />
      case 'feedback':
        return <Feedback />
      case 'salarycomparison':
        return <SalaryComparison />
            case 'rolebenchmarked':
        return <RoleBenchmarked />
      default:
        return <Dashboard />
    }
  }

  return (
    <DashboardLayout otherProps={newMsg}>{getPageContent()}</DashboardLayout>
  )
}

export default DashboardPage
