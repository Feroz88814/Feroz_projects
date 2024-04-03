import React, { useState } from 'react'
import Image from 'next/image'
import DashboardLayout from '../../Companydashboard'
import HeadingComponent from '../../Companydashboard/Common/Title'
import styles from '../../Companydashboard/dashboard/dashboard.module.scss'
import historyIcon from '../../../public/images/dashboard/history_icon.png'
import Link from 'next/link'
import { useRouter } from 'next/router'

import { showToast } from '../../Components/Common/Methods'
import dashboardIcon from '../../../public/images/dashboard/search_Logo.png'
import { getSearchDashboarddata } from '../api/companiesLite'

const RolesList = () => {
  const [dashData, setDashdata] = useState<any>([])
  const [loading, setLoading] = React.useState(false)
  console.log(loading)
  const router = useRouter()
  const onViewListClick = (selectedItem: string, userData: any) => {
    router.push(
      {
        pathname: `/companieslite/matched/${selectedItem}`,
        query: { userData: JSON.stringify(userData) },
      },
      `/companieslite/matched/${selectedItem}`,
    )
  }
  const onshortListClick = (selectedItem: string) => {
    router.push(
      {
        pathname: `/companieslite/officers/${selectedItem}`,
      },
      `/companieslite/officers/${selectedItem}`,
    )
  }
  // Access the searchValue from the query parameters
  React.useEffect(() => {
    setLoading(true)
    getSearchDashboarddata()
      .then((res: any) => {
        setLoading(false)
        setDashdata(res.data)
      })
      .catch((err) => showToast(err.message))
  }, [])

  return (
    <div>
      <DashboardLayout>
        {/* main head */}

        {dashData.Users && dashData.Users.length > 0 ? (
          <>
            <div className={`${styles['act-list-head']} px-5`}>
              <div className={styles['act-dashboard-content']}>
                <HeadingComponent title="Current Searches" />
              </div>
              <div className="btn-drop-down d-flex gap-3 ">
                <Link
                  className={`${styles['act-btn-history']} act-btn act-border d-flex align-items-center gap-2 act-border-pri-info`}
                  href="/companieslite/history"
                >
                  <Image
                    src={historyIcon}
                    alt="download icon"
                    width={20}
                    height={20}
                  />
                  <span>History</span>
                </Link>
                <div>
                  <Link href="/companieslite/executive?modal=true">
                    {' '}
                    <button
                      type="submit"
                      className="act-btn act-btn-primary fs-14"
                    >
                      Start New Search
                    </button>
                  </Link>
                </div>
              </div>
            </div>
            <div
              className={`d-flex flex-wrap justify-content-around p-5 gap-3`}
            >
              {dashData?.Users &&
                dashData?.Users?.map((item: any) => (
                  <div
                    key={item.id}
                    className={`${styles['view-search-item']} fs-20 fw-semibold d-flex justify-content-between mb-2`}
                  >
                    {item.candidate_role}
                    <div className="d-flex gap-4">
                      <div
                        className={`${styles['view-list']} fs-18`}
                        onClick={() =>
                          onViewListClick(item.candidate_type, item)
                        }
                      >
                        Matched List
                      </div>
                      <div
                        className={`${styles['view-list']} fs-18`}
                        onClick={() => onshortListClick(item.candidate_type)}
                      >
                        Short List
                      </div>
                    </div>
                  </div>
                ))}
            </div>{' '}
          </>
        ) : (
          <div className="search-content">
            <div className={`d-flex justify-content-center m-5`}>
              <Image
                src={dashboardIcon}
                alt="dashboardIcon"
                width={316}
                height={279}
              />
            </div>
            <span className={`d-flex justify-content-center fw-medium fs-24`}>
              No active searches
            </span>
            <div className={`d-flex justify-content-center mt-3`}>
              <Link href="/companieslite/executive?modal=true">
                {' '}
                <button
                  type="submit"
                  className="act-btn act-btn-primary "
                  // onClick={handleStartSearch}
                >
                  Start New Search
                </button>
              </Link>
            </div>
          </div>
        )}
      </DashboardLayout>
    </div>
  )
}

export default RolesList
