import React, { useEffect, useState } from 'react'
import DashboardLayout from '../..'
import { useRouter } from 'next/router'
import TableHeading from '../../Common/tableheading'
import styles from '../../../Companydashboard/dashboard/dashboard.module.scss'
import TableContent1 from '../Csuit/Pagecontent/tableContent1'
import ModalContent from '../Csuit/CFO/Preferences/ModalContent'
import settingsIcon from '../../../../public/images/svg/dashboard/settings.svg'
import Image from 'next/image'

const MatchSuit = ({
  userData,
  setReload,
  setLoading,
  setOverlayMessage,
  setIsConnectTriggered,
}: any) => {
  const router = useRouter()
  const [filterData, setFilterData] = useState<any>([]) // State to hold the filtered data

  const handleViewSearch = () => {
    const link = `/companieslite/officers/${userData[0]?.searchdata?.candidate_type}/${userData[0]?.searchdata?._id}`
    router.push(link)
  }

  const handleFilterChange = (filteredData: any) => {
    setFilterData(filteredData)
  }

  //when filter change for connection request
  useEffect(() => {
    if (filterData?.length > 0 && userData?.length > 0) {
      const updatedFilterData = filterData.map((item: any) => {
        const match = userData.find(
          (u: any) => u.searchdata._id === item.searchdata._id,
        )
        if (!match) return item

        return {
          ...item,
          users: item.users.map((user: any) => {
            const updatedUser = match.users.find(
              (u: any) => u.user_id === user.user_id,
            )
            return updatedUser || user
          }),
        }
      })

      setFilterData(updatedFilterData)
    }
  }, [userData])

  const [show, setShow] = useState(false)
  const handleShow = () => setShow(true)
  const handleClose = () => setShow(false)
  const candidate_role = userData?.[0]?.searchdata?.candidate_role
    ?.match(/\(([^)]+)\)/)?.[1]
    .trim()
  const filter_candidate_role = filterData[0]?.searchdata?.candidate_role
    ?.match(/\(([^)]+)\)/)?.[1]
    .trim()
  const checkShortlistedStatus = (userData: any) => {
    return userData?.some((item: any) =>
      item.users.some(
        (user: any) =>
          user.shortlisted_status !== null &&
          user.shortlisted_status !== 'Request Sent' &&
          user.shortlisted_status !== 'Decline',
      ),
    )
  }
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefresh = () => {
    setIsRefreshing(true)
    setReload(true) // ✅
    setTimeout(() => setIsRefreshing(false), 1000) // spinner reset
  }

  return (
    <div>
      <DashboardLayout>
        {userData && (
          <div className={styles['act-table-head']}>
            <TableHeading
              title={
                userData && userData[0]?.searchdata
                  ? `Matched ${
                      filterData.length > 0
                        ? filterData && filter_candidate_role !== undefined
                          ? filter_candidate_role
                          : filterData[0]?.searchdata?.candidate_role
                        : userData && candidate_role !== undefined
                          ? candidate_role
                          : userData[0]?.searchdata?.candidate_role
                    } (${
                      filterData.length > 0
                        ? filterData[0]?.users.length
                        : userData[0]?.users.length
                    })`
                  : `No data available`
              }
              handlesearch={handleViewSearch}
              industryData={userData}
              filterData={filterData}
              onFilterChange={handleFilterChange}
              handleRefresh={handleRefresh}
              isRefreshing={isRefreshing}
            />
            <div
              className="act-btn act-border1 act-border-gray act-border1-mb"
              onClick={handleShow}
              style={{ padding: '1.2rem 1.25rem 1rem 1.25rem' }}
            >
              <Image src={settingsIcon} alt="download icon" />
              <span>Preferences</span>
            </div>
            <div className="btn-drop-down d-flex mt-lg-0 mt-4">
              <button
                type="submit"
                className="act-btn act-btn-primary fs-18 mx-1"
                value="search"
                onClick={handleViewSearch}
                disabled={userData && !checkShortlistedStatus(userData)}
              >
                View Shortlisted
              </button>
            </div>
          </div>
        )}
        <TableContent1
          userData={filterData.length > 0 ? filterData : userData}
          setReload={setReload}
          setLoading={setLoading}
          setOverlayMessage={setOverlayMessage}
          setIsConnectTriggered={setIsConnectTriggered}
        />
      </DashboardLayout>
      <ModalContent
        show={show}
        handleClose={handleClose}
        userData={userData?.[0]?.searchdata}
        setLoading={setLoading}
      />
    </div>
  )
}

export default MatchSuit
