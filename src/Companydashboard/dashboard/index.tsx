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
        <div className={`${styles['act-dashboard-head']} py-md-2`}>
          <HeadingComponent title="Current Search" />
        </div>
        <div className={`${styles['img-dashboard-main']}`}>
          {' '}
          <Image
            src={dashboardIcon}
            alt="dashboardIcon"
            width={318}
            height={318}
          />
        </div>
        <span className={`${styles['btn-search-txt']} fw-medium fs-24`}>
          No active searches
        </span>
        <div className={`${styles['dashboard-btn-txt']} mt-3`}>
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
      </DashboardLayout>
    </div>
  )
}

export default Dashboard
