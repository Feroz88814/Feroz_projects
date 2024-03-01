import React from 'react'
import Image from 'next/image'
import DashboardLayout from '../../Companydashboard'
import HeadingComponent from '../Common/Title'
import styles from './dashboard.module.scss'
import dashboardIcon from '../../../public/images/dashboard/dashboard-icon.png'
import Link from 'next/link'

const Dashboard = () => {
  return (
    <div>
      <DashboardLayout>
        {/* main head */}
        <div className={`${styles['act-list-head']} px-5`}>
          <div className={styles['act-dashboard-content']}>
            <HeadingComponent title="Current Search" />
          </div>
        </div>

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
      </DashboardLayout>
    </div>
  )
}

export default Dashboard
