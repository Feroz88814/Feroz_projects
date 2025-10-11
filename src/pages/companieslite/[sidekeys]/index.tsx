import React, { useState } from 'react'
import { useRouter } from 'next/router'
import Dashboard from '../../../Companydashboard/dashboard'
import Portfolio from '../../../Companydashboard/Portfolio'
import News from '../../../Companydashboard/News'
import MyAccountCompanies from '../../../Components/MyAccount/Companies'
import Companydashboard from '../../../Companydashboard'
import { Gatekeeper } from '../../../Components/Common/GateKeeper'
import { getLoggedInUser, getNews } from '../../api/companiesLite'
import ModalOverlay from '../../../Onboarding/Common/screenOverlay'
import SalaryComparison from '../../../Companydashboard/salarycomparison'
import RoleBenchmarked from '../../../Companydashboard/salarycomparison/rolebenchmarked'

const DashboardPage = () => {
  const router = useRouter()
  const { sidekeys } = router.query
  const [newMsg, setnewMsg] = useState<any>()
  const [cardData, setCardData] = useState<any[]>([])
  const [loader, setLoader] = useState<any>(true)

  React.useEffect(() => {
    if (!getLoggedInUser()) {
      router.push('/login')
    } else {
      getNews().then((res) => {
        setCardData(res?.data?.data)
        const notify = cardData?.filter((va: any) => va.read_status === false)
        setLoader(false)
        setnewMsg(notify?.length)
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loader, sidekeys])

  const getPageContent = () => {
    switch (sidekeys) {
      case 'dashboard':
        return <Dashboard />
      case 'portfolio':
        return <Portfolio />
      case 'news':
        return (
          cardData &&
          !loader && <News cardData={cardData} setLoader={setLoader} />
        )
      case 'account':
        return <MyAccountCompanies />
      case 'salarycomparison':
        return <SalaryComparison />
              case 'rolebenchmarked':
        return <RoleBenchmarked />
      default:
        return <Dashboard />
    }
  }

  return (
    <Gatekeeper>
      <Companydashboard otherProps={newMsg}>
        {getPageContent()}
      </Companydashboard>
      {loader && <ModalOverlay />}
    </Gatekeeper>
  )
}

export default DashboardPage
