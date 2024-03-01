import React from 'react'
import Image from 'next/image'
import DashboardLayout from '../../Companydashboard'
import HeadingComponent from '../../Companydashboard/Common/Title'
import styles from '../../Companydashboard/dashboard/dashboard.module.scss'
import historyIcon from '../../../public/images/dashboard/history_icon.png'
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

const RolesList = () => {
  const router = useRouter()
  const onViewListClick = (selectedItem: string) => {
    router.push(
      {
        pathname: `/companieslite/officers/${selectedItem}`,
      },
      `/companieslite/officers/${selectedItem}`,
    )
  }
  // Access the searchValue from the query parameters

  return (
    <div>
      <DashboardLayout>
        {/* main head */}
        <div className={`${styles['act-list-head']} px-5`}>
          <div className={styles['act-dashboard-content']}>
            <HeadingComponent title="Current Search" />
          </div>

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
        </div>

        <div className={`d-flex flex-wrap justify-content-around  p-4 gap-3`}>
          {ViewsearchLists.map((item) => (
            <div
              key={item.id}
              className={`${styles['view-search-item']} fs-20 fw-semibold position-relative mb-2`}
            >
              {item.label}
              <div
                className={`${styles['view-list']} position-absolute fs-18`}
                onClick={() => onViewListClick(item.value)}
              >
                View List
              </div>
            </div>
          ))}
        </div>
      </DashboardLayout>
    </div>
  )
}

export default RolesList
