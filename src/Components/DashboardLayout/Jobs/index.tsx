import React from 'react'
import DashboardLayout from '../DashboardLayout'
import styles from './jobs.module.scss';
import HeadingComponent from '../Common/Title';
import TabsDasboard from './Tabsdasboard';

const Jobs = () => {
  return (
    <DashboardLayout>
         {/* main head */}
         <div className={`${styles['act-job-head']} py-md-2 mt-3 mt-md-3`}>
          <HeadingComponent title="Opportunities for you" />
        </div>
        <TabsDasboard />
    </DashboardLayout>
  )
}

export default Jobs;
