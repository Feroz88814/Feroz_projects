import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import MyTabsComponent from '../../../../../Companydashboard/Common/navTabs'
import { shortlistedCompany } from '../../../../../pages/api/companiesOnboarding'
import { useParams } from 'next/navigation'
import AllCfo from './AllCfo'
import ShortListed from './Shortlisted'
import Interview from './Interview'
import Selected from './Selected'
import Declined from './Offerdecline'

const TabsDasboard = ({
  onTabChange,
  userData,
  setFilterData,
  filterData,
  setLoading,
  loading,
  activeKey,
  setApiData,
}: any) => {
  const [user, setUser] = React.useState<any>([])

  const [interviewData, setInterviewData] = React.useState<any>([])

  const [shortlistedUsers, setShortlistedUsers] = React.useState<any[]>([])

  const [selectedData, setSelectedData] = React.useState<any[]>([])

  const [declineData, setDeclineData] = React.useState<any[]>([])

  const router = useRouter()

  const params = useParams()

  const { croles } = router.query

  const searchId = params?.croles?.[1] || croles?.[1] || userData?._id
  const [acceptLoader, setAcceptLoader] = useState(false)
  const [shortlistLoader, setShortlistLoader] = useState(false)
  const [interviewLoad, setInterviewLoad] = useState(false)
  const [offerLoad, setOfferLoad] = useState(false)
  React.useEffect(() => {
    setAcceptLoader(true)
    const params = {
      key: 'shortlisted_status',
      value: ['Accepted', 'Withdrawn'],
      search_id: searchId,
    }
    shortlistedCompany(params).then((res: any) => {
      setUser(res?.data?.data)
      setAcceptLoader(false)
      setLoading(false)
    })
  }, [searchId, loading, setLoading])

  React.useEffect(() => {
    setShortlistLoader(true)
    const params = {
      key: 'move_to_shortlist',
      value: 'shortlisted',
      search_id: searchId,
    }
    shortlistedCompany(params).then((res: any) => {
      // const shortlistedData = res?.data?.data?.filter(
      //   (user: any) => user.interview_status === null,
      // )
      setShortlistLoader(false)
      setShortlistedUsers(res?.data?.data)
    })
  }, [searchId, loading])

  React.useEffect(() => {
    setInterviewLoad(true)
    const params = {
      key: 'interview_status',
      value: true,
      search_id: searchId,
    }
    shortlistedCompany(params).then((res: any) => {
      // const interData = res?.data?.data?.filter(
      //   (user: any) =>
      //     user.offer_status === null || user.offer_status === 'Not Selected',
      // )
      setInterviewLoad(false)
      setInterviewData(res?.data?.data)
    })
  }, [searchId, loading])

  React.useEffect(() => {
    setOfferLoad(true)
    const params = {
      key: 'offer_status',
      values: 'Offer Accepted',
      search_id: searchId,
    }

    shortlistedCompany(params).then((res: any) => {
      const interData = res?.data?.data?.filter(
        (user: any) =>
          user.offer_status === 'Offer Sent' &&
          user.shortlisted_status !== 'Withdrawn',
      )
      const interAcceptData = res?.data?.data?.filter(
        (user: any) =>
          user.offer_status === 'Offer Accepted' &&
          user.shortlisted_status !== 'Withdrawn',
      )
      setSelectedData([...interData, ...interAcceptData])
      setOfferLoad(false)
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
    })
  }, [searchId, loading])

  useEffect(() => {
    switch (activeKey) {
      case 'All CFO’s': {
        setFilterData(user)
        setApiData(user)
        return
      }
      case 'Shortlisted': {
        setFilterData(shortlistedUsers)
        setApiData(shortlistedUsers)
        return
      }
      case 'Interview': {
        setFilterData(interviewData)
        setApiData(interviewData)
        return
      }
      case 'Selected': {
        setFilterData(selectedData)
        setApiData(selectedData)
        return
      }
      case 'Offer Declined': {
        setFilterData(declineData)
        setApiData(declineData)
        return
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    activeKey,
    declineData,
    interviewData,
    selectedData,
    shortlistedUsers,
    user,
  ])

  const tabsData = [
    {
      eventKey: 'All CFO’s',
      title: `Accepted (${user?.length})`,
      component: !acceptLoader && (
        <AllCfo
          data="All CFO’s"
          userData={filterData}
          setLoading={setLoading}
          searchParams={userData}
          onTabChange={onTabChange}
        />
      ),
    },
    {
      eventKey: 'Shortlisted',
      title: `Shortlisted (${shortlistedUsers?.length})`,
      component: !shortlistLoader && (
        <ShortListed
          data="Shortlisted"
          userData={filterData}
          setLoading={setLoading}
          searchParams={userData}
          onTabChange={onTabChange}
        />
      ),
    },
    {
      eventKey: 'Interview',
      title: `Interview (${interviewData?.length})`,
      component: !interviewLoad && (
        <Interview
          data="Interview"
          userData={filterData}
          setLoading={setLoading}
          searchParams={userData}
          onTabChange={onTabChange}
        />
      ),
    },
    {
      eventKey: 'Selected',
      title: `Selected (${selectedData?.length})`,
      component: !offerLoad && (
        <Selected
          data="Selected"
          userData={filterData}
          setLoading={setLoading}
          searchParams={userData}
          onTabChange={onTabChange}
        />
      ),
    },
    {
      eventKey: 'Offer Declined',
      title: `Offer Declined (${declineData?.length})`,
      component: (
        <Declined
          data="Offer Declined"
          userData={filterData}
          setLoading={setLoading}
          searchParams={userData}
          onTabChange={onTabChange}
        />
      ),
    },
  ]

  return (
    <div className="act-tabswrap">
      <MyTabsComponent
        tabs={tabsData}
        onTabChange={onTabChange}
        activeKey={activeKey}
      />
    </div>
  )
}

export default TabsDasboard
