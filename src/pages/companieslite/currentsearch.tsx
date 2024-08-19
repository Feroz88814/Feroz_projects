import React, { useState } from 'react'
import Image from 'next/image'
import HeadingComponent from '../../Companydashboard/Common/Title'
import styles from '../../Companydashboard/dashboard/dashboard.module.scss'
import historyIcon from '../../../public/images/dashboard/history_icon.png'
import Link from 'next/link'
import { useRouter } from 'next/router'
import DashboardLayout from '../../Companydashboard'
import { showToast, useWindowSize } from '../../Components/Common/Methods'
import dashboardIcon from '../../../public/images/dashboard/search.gif'
import { getSearchDashboarddata } from '../api/companiesLite'
import ModalOverlay from '../../Onboarding/Common/screenOverlay'
import { Gatekeeper } from '../../Components/Common/GateKeeper'
import Head from 'next/head'

const RolesList = () => {
  const [dashData, setDashdata] = useState<any>([])
  const [loading, setLoading] = React.useState(false)

  const router = useRouter()
  const currentPath: any = router.asPath.replace(
    '/companieslite/currentsearch#',
    '',
  )
  const onViewListClick = (selectedItem: string, userData: any) => {
    router.push(
      {
        pathname: `/companieslite/matched/${selectedItem}/${userData?._id}`,
        query: { userData: JSON.stringify(userData) },
      },
      `/companieslite/matched/${selectedItem}/${userData?._id}`,
    )
  }
  const onshortListClick = (selectedItem: string, userData: any) => {
    router.push(
      {
        pathname: `/companieslite/officers/${selectedItem}/${userData?._id}`,
        query: { userData: JSON.stringify(userData) },
      },
      `/companieslite/officers/${selectedItem}/${userData?._id}`,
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
  }, [currentPath])

  React.useEffect(() => {
    scrollToDiv(currentPath)
  }, [currentPath, dashData])
  const scrollToDiv = (id: any) => {
    const element = document.getElementById(id)
    element?.classList.add(styles['higlightList'])
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 300,
        behavior: 'smooth',
      })
      // setTimeout(() => {
      //   element?.classList.remove(styles['higlightList'])
      // }, 10000)
    }
  }
  const { width } = useWindowSize()
  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold
  const checkShortlistedStatus = (item: any) => {
    return item?.shortlistedUserData.some(
      (user: any) =>
        user.shortlisted_status !== null &&
        user.shortlisted_status !== 'Request Sent' &&
        user.shortlisted_status !== 'Decline',
    )
  }

  return (
    <Gatekeeper>
      <Head>
        <title>Actualized | Current Searches</title>
      </Head>
      <DashboardLayout>
        {dashData.Users && dashData.Users.length > 0 ? (
          <>
            <div className={`${styles['act-list-head']} px-md-5 py-3`}>
              <div
                className={
                  isDesktop
                    ? styles['act-dashboard-content']
                    : styles['act-dashboard-content1']
                }
              >
                <HeadingComponent title="Current Searches" />
              </div>
              <div
                className={`${styles.btn_grp} btn-drop-down d-flex align-items-stretch gap-3 px-3`}
              >
                <Link
                  className={`${styles['act-btn-history']} 
                  act-btn act-border d-flex align-items-center gap-2 act-border-pri-info`}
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
                <Link
                  href="/companieslite/executive?modal=true"
                  className="act-btn act-btn-primary fs-14 d-flex align-items-center justify-content-center w-auto"
                >
                  Start New Search
                </Link>
              </div>
            </div>
            <div
              className={`d-flex flex-wrap justify-content-around p-3 p-md-5 gap-3`}
            >
              {dashData?.Users &&
                dashData?.Users?.map((item: any) => (
                  <>
                    {item.candidate_role && (
                      <div
                        key={item._id}
                        id={item._id}
                        className={`${styles['view-search-item']} fs-20 fw-semibold d-flex justify-content-between mb-2`}
                      >
                        {item.candidate_role}
                        {item.search_status ? (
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
                              className={`${styles['view-list']} fs-18 ${
                                !checkShortlistedStatus(item)
                                  ? styles['disabled-shortlist']
                                  : ''
                              }`}
                              onClick={() =>
                                onshortListClick(item.candidate_type, item)
                              }
                            >
                              Short List
                            </div>
                          </div>
                        ) : item.search_completion_status ===
                          'Completed Search' ? (
                          <div className={`${styles['view-data']}`}>
                            Search Completed
                          </div>
                        ) : (
                          <div className={`${styles['view-data']} `}>
                            Search Closed
                          </div>
                        )}
                      </div>
                    )}
                  </>
                ))}
            </div>
          </>
        ) : (
          <div
            className="search-content p-5"
            style={{ height: 'calc(100vh - 76px)', alignContent: 'center' }}
          >
            <div
              className={`d-flex justify-content-center`}
              style={{ margin: '0px 50px 50px 50px' }}
            >
              <Image
                className="p-2 p-md-0"
                src={dashboardIcon}
                alt="dashboardIcon"
                width={316}
                height={279}
              />
            </div>
            <span className={`d-flex justify-content-center fw-medium fs-24`}>
              No active searches
            </span>
            <Link
              href="/companieslite/executive?modal=true"
              style={{ width: 'fit-content' }}
              className="act-btn act-btn-primary d-block mx-auto mt-3 px-3"
            >
              Start New Search
            </Link>
          </div>
        )}
        {loading && <ModalOverlay />}
      </DashboardLayout>
    </Gatekeeper>
  )
}

export default RolesList
