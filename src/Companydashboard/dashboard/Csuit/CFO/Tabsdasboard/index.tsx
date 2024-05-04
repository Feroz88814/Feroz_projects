import React, { lazy } from 'react'
// import MyTabsComponent from '../../Common/navTabs';
import { useRouter } from 'next/router'
import MyTabsComponent from '../../../../../Companydashboard/Common/navTabs'
import { shortlistedCompany } from '../../../../../pages/api/companiesOnboarding'
interface TabsDasboardProps {
  userData: any
  onTabChange: any
  setFiltData: any
  filterData: any
}

const TabsDasboard: React.FC<TabsDasboardProps> = ({
  onTabChange,
  userData,
  setFiltData,
  filterData,
}) => {
  const [user, setUser] = React.useState<any>([])
  const [interviewData, setInterviewData] = React.useState<any>([])
  const [shortlistedUsers, setShortlistedUsers] = React.useState<any[]>([])
  const [selectedData, setSelectedData] = React.useState<any[]>([])
  const [declineData, setDeclineData] = React.useState<any[]>([])

  React.useEffect(() => {
    const params = {
      key: 'shortlisted_status',
      value: 'Accepted',
    }
    shortlistedCompany(params).then((res: any) => {
      setUser(res?.data?.data)
      setFiltData(res?.data?.data)
      const shortlistedData = res?.data?.data?.filter(
        (user: any) => user.interview_status === null,
      )
      setShortlistedUsers(shortlistedData)
      setFiltData(shortlistedData)
    })
  }, [])

  React.useEffect(() => {
    const params = {
      key: 'interview_status',
      value: 'true',
    }
    shortlistedCompany(params).then((res: any) => {
      const interData = res?.data?.data?.filter(
        (user: any) => user.offer_status === null,
      )
      setInterviewData(interData)
      setFiltData(interData)
    })
  }, [])
  React.useEffect(() => {
    const params = {
      key: 'offer_status',
      values: 'Offer Sent',
    }

    shortlistedCompany(params).then((res: any) => {
      const interData = res?.data?.data?.filter(
        (user: any) => user.offer_status === 'Offer Sent',
      )
      const interAcceptData = res?.data?.data?.filter(
        (user: any) => user.offer_status === 'Offer Accepted',
      )
      setSelectedData([...interData, ...interAcceptData])
      setFiltData([...interData, ...interAcceptData])
    })
  }, [])

  React.useEffect(() => {
    const params = {
      key: 'offer_status',
      values: 'Declined',
    }

    shortlistedCompany(params).then((res: any) => {
      const interData = res?.data?.data?.filter(
        (user: any) => user.offer_status === 'Declined',
      )
      setDeclineData(interData)
      setFiltData(interData)
    })
  }, [])

  const router = useRouter()
  const { croles } = router.query

  const allCfoComponent = lazy(() =>
    import('./AllCfo').then((module) => ({
      default: (props: any) => (
        <module.default
          {...props}
          userData={filterData?.length === 0 ? user : filterData}
        />
      ),
    })),
  )
  const Shortlisted = lazy(() =>
    import('./Shortlisted').then((module) => ({
      default: (props: any) => (
        <module.default
          {...props}
          userData={filterData?.length === 0 ? shortlistedUsers : filterData}
        />
      ),
    })),
  )
  const Interview = lazy(() =>
    import('./Interview').then((module) => ({
      default: (props: any) => (
        <module.default
          {...props}
          userData={filterData?.length === 0 ? interviewData : filterData}
        />
      ),
    })),
  )
  const Selected = lazy(() =>
    import('./Selected').then((module) => ({
      default: (props: any) => (
        <module.default
          {...props}
          userData={filterData?.length === 0 ? selectedData : filterData}
        />
      ),
    })),
  )
  const Declined = lazy(() =>
    import('./Offerdecline').then((module) => ({
      default: (props: any) => (
        <module.default
          {...props}
          userData={filterData?.length === 0 ? declineData : filterData}
        />
      ),
    })),
  )

  const tabsData = [
    {
      eventKey: 'All CFO’s',
      title:
        croles === 'CFO'
          ? `${userData && userData.candidate_role} (${user?.length})`
          : croles === 'CHRO'
            ? `${userData && userData.candidate_role} (${user?.length})`
            : `${userData && userData.candidate_role} (${user?.length})`,
      component: allCfoComponent,
    },
    {
      eventKey: 'Shortlisted',
      title: `Shortlisted (${shortlistedUsers?.length})`,
      component: Shortlisted,
    },
    {
      eventKey: 'Interview',
      title: `Interview (${interviewData?.length})`,
      component: Interview,
    },
    {
      eventKey: 'Selected',
      title: `Selected (${selectedData?.length})`,
      component: Selected,
    },
    {
      eventKey: 'Offer Declined',
      title: `Offer Declined (${declineData?.length})`,
      component: Declined,
    },
  ]

  return (
    <div className="act-tabswrap">
      <MyTabsComponent tabs={tabsData} onTabChange={onTabChange} />
    </div>
  )
}

export default TabsDasboard
