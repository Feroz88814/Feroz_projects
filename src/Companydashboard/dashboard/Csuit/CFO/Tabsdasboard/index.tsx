import React from 'react'
// import MyTabsComponent from '../../Common/navTabs';
import { useRouter } from 'next/router'
import MyTabsComponent from '../../../../../Companydashboard/Common/navTabs'
import { shortlistedCompany } from '../../../../../pages/api/companiesOnboarding'
import { useParams } from 'next/navigation'
import AllCfo from './AllCfo'
import ShortListed from './Shortlisted'
import Interview from './Interview'
import Selected from './Selected'
import Declined from './Offerdecline'
interface TabsDasboardProps {
  userData: any
  onTabChange: any
  setFiltData: any
  filterData: any
  setLoading: any
  loading: any
}

const TabsDasboard: React.FC<TabsDasboardProps> = ({
  onTabChange,
  userData,
  setFiltData,
  filterData,
  setLoading,
  loading,
}) => {
  const [user, setUser] = React.useState<any>([])
  const [interviewData, setInterviewData] = React.useState<any>([])
  const [shortlistedUsers, setShortlistedUsers] = React.useState<any[]>([])
  const [selectedData, setSelectedData] = React.useState<any[]>([])
  const [declineData, setDeclineData] = React.useState<any[]>([])

  const router = useRouter()
  const params = useParams()
  const { croles } = router.query
  const searchId = params?.croles?.[1] || croles?.[1] || userData?._id
  React.useEffect(() => {
    const params = {
      key: 'shortlisted_status',
      value: 'Accepted',
      search_id: searchId,
    }
    shortlistedCompany(params).then((res: any) => {
      setUser(res?.data?.data)
    })
  }, [searchId, loading])

  React.useEffect(() => {
    const params = {
      key: 'move_to_shortlist',
      value: 'shortlisted',
      search_id: searchId,
    }
    shortlistedCompany(params).then((res: any) => {
      const shortlistedData = res?.data?.data?.filter(
        (user: any) => user.interview_status === null,
      )
      setShortlistedUsers(shortlistedData)
      setFiltData(shortlistedData)
    })
  }, [searchId, loading])
  React.useEffect(() => {
    const params = {
      key: 'interview_status',
      value: 'true',
      search_id: searchId,
    }
    shortlistedCompany(params).then((res: any) => {
      const interData = res?.data?.data?.filter(
        (user: any) => user.offer_status === null,
      )
      setInterviewData(interData)
      setFiltData(interData)
    })
  }, [searchId, loading])
  React.useEffect(() => {
    const params = {
      key: 'offer_status',
      values: 'Offer Accepted',
      search_id: searchId,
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
  }, [searchId, loading])

  React.useEffect(() => {
    const params = {
      key: 'offer_status',
      value: 'Declined',
      search_id: searchId,
    }

    shortlistedCompany(params).then((res: any) => {
      const interData = res?.data?.data?.filter(
        (user: any) => user.offer_status === 'Declined',
      )
      setDeclineData(interData)
      setFiltData(interData)
      setLoading(false)
    })
  }, [searchId, loading])
  // const allCfoComponent = lazy(() =>
  //   import('./AllCfo').then((module) => ({
  //     default: (props: any) => (
  //       <module.default
  //         {...props}
  //         userData={filterData?.length === 0 ? user : filterData}
  //       />
  //     ),
  //   })),
  // )
  // const Shortlisted = lazy(() =>
  //   import('./Shortlisted').then((module) => ({
  //     default: (props: any) => (
  //       <module.default
  //         {...props}
  //         userData={filterData?.length === 0 ? shortlistedUsers : filterData}
  //       />
  //     ),
  //   })),
  // )
  // const Interview = lazy(() =>
  //   import('./Interview').then((module) => ({
  //     default: (props: any) => (
  //       <module.default
  //         {...props}
  //         userData={filterData?.length === 0 ? interviewData : filterData}
  //       />
  //     ),
  //   })),
  // )
  // const Selected = lazy(() =>
  //   import('./Selected').then((module) => ({
  //     default: (props: any) => (
  //       <module.default
  //         {...props}
  //         userData={filterData?.length === 0 ? selectedData : filterData}
  //       />
  //     ),
  //   })),
  // )
  // const Declined = lazy(() =>
  //   import('./Offerdecline').then((module) => ({
  //     default: (props: any) => (
  //       <module.default
  //         {...props}
  //         userData={filterData?.length === 0 ? declineData : filterData}
  //       />
  //     ),
  //   })),
  // )

  const tabsData = [
    {
      eventKey: 'All CFO’s',
      title:
        croles === 'CFO'
          ? `${userData && userData.candidate_role} (${user?.length})`
          : croles === 'CHRO'
            ? `${userData && userData.candidate_role} (${user?.length})`
            : `${userData && userData.candidate_role} (${user?.length})`,
      component: (
        <AllCfo
          data="All CFO’s"
          userData={filterData?.length === 0 ? user : filterData}
          setLoading={setLoading}
        />
      ),
    },
    {
      eventKey: 'Shortlisted',
      title: `Shortlisted (${shortlistedUsers?.length})`,
      component: (
        <ShortListed
          data="Shortlisted"
          userData={filterData?.length === 0 ? shortlistedUsers : filterData}
          setLoading={setLoading}
        />
      ),
    },
    {
      eventKey: 'Interview',
      title: `Interview (${interviewData?.length})`,
      component: (
        <Interview
          data="Interview"
          userData={filterData?.length === 0 ? interviewData : filterData}
          setLoading={setLoading}
        />
      ),
    },
    {
      eventKey: 'Selected',
      title: `Selected (${selectedData?.length})`,
      component: (
        <Selected
          data="Selected"
          userData={filterData?.length === 0 ? selectedData : filterData}
          setLoading={setLoading}
        />
      ),
    },
    {
      eventKey: 'Offer Declined',
      title: `Offer Declined (${declineData?.length})`,
      component: (
        <Declined
          data="Offer Declined"
          userData={filterData?.length === 0 ? declineData : filterData}
          setLoading={setLoading}
        />
      ),
    },
  ]

  return (
    <div className="act-tabswrap">
      <MyTabsComponent tabs={tabsData} onTabChange={onTabChange} />
    </div>
  )
}

export default TabsDasboard
