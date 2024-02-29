import React from 'react'
import Button from 'react-bootstrap/Button'
import Image from 'next/image'
import DashboardLayout from '../../../../Companydashboard'
import HeadingComponent from '../../../Common/Title'
import styles from '../../dashboard.module.scss'
import Link from 'next/link'
import filterIcon from '../../../../../public/images/svg/dashboard/filter.svg'
// import plusIcon from '../../../../public/images/svg/dashboard/plus.svg'
import settingsIcon from '../../../../../public/images/svg/dashboard/settings.svg'
import TabsDasboard from './Tabsdasboard'

const Dashboard = () => {
  return (
    <div>
      <DashboardLayout>
        {/* main head */}
        <div className={`${styles['act-dashboard-list']} py-md-2`}>
          <HeadingComponent
            title="Current Search"
            crole="Chief Financial Officer"
          />

          <div className="act-btnContainer">
            <Link className="act-btn act-border act-border-gray" href={''}>
              <Image src={filterIcon} alt="download icon" />
              <span>Filter</span>
            </Link>
            <Button className="act-btn act-border act-border-gray" disabled>
              <Image src={settingsIcon} alt="download icon" />
              <span>Preferences </span>
            </Button>
          </div>
        </div>
        <TabsDasboard />
      </DashboardLayout>
    </div>
  )
}

export default Dashboard
