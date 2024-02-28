import React from 'react'
import Image from 'next/image'
import DashboardLayout from '../../Companydashboard'
import HeadingComponent from '../Common/Title'
import styles from './dashboard.module.scss'
import historyIcon from '../../../public/images/dashboard/history_icon.png'
import dashboardIcon from '../../../public/images/dashboard/dashboard-icon.png'
import Link from 'next/link'
import { useRouter } from 'next/router'
interface ViewsearchList {
  id: any
  value: string
  label: string
}

const ViewsearchLists: ViewsearchList[] = [
  { id: 1, value: 'CFO', label: 'Chief Financial Officer' },
  { id: 2, value: 'CHRO', label: 'Chief Human Resources Officer' },
  { id: 3, value: 'CEO', label: 'Chief Executive Officer' },
]

const onViewListClick = (selectedItem: any) => {
  // Handle the click event with the selected item data
  console.log('View List clicked for:', selectedItem)
}
const Dashboard = () => {
  const router = useRouter()

  // Access the searchValue from the query parameters
  const searchValue = router.query.search
  return (
    <div>
      <DashboardLayout>
        {/* main head */}
        <div className={`${styles['act-list-head']} px-5`}>
          <div className={styles['act-dashboard-content']}>
            <HeadingComponent title="Current Search" />
          </div>
          {searchValue === '1' && (
            <div className="btn-drop-down d-flex gap-3 ">
              <Link
                className={`${styles['act-btn-history']} act-btn act-border d-flex align-items-center gap-2 act-border-pri-info`}
                href={''}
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
                <button type="submit" className="act-btn act-btn-primary fs-14">
                  Start New Search
                </button>
              </div>
            </div>
          )}
        </div>

        {searchValue === '1' ? (
          <div className={`d-flex flex-wrap justify-content-around  p-4 gap-3`}>
            {ViewsearchLists.map((item) => (
              <div
                key={item.id}
                className={`${styles['view-search-item']} fs-20 fw-semibold position-relative mb-2`}
              >
                {item.label}
                <div
                  className={`${styles['view-list']} position-absolute fs-18`}
                  onClick={() => onViewListClick(item)}
                >
                  View List
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="search-content">
            <div className={`d-flex justify-content-center m-3`}>
              <Image
                src={dashboardIcon}
                alt="dashboardIcon"
                width={318}
                height={318}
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

export default Dashboard
