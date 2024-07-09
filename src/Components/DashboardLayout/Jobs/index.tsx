import React from 'react'
import styles from './jobs.module.scss'
import HeadingComponent from '../Common/Title'
import TabsDasboard from './Tabsdasboard'
import { useRemoveBodyBorder } from '../../Common/Methods'

const Jobs = () => {
  useRemoveBodyBorder()
  return (
    <div>
      {/* main head */}
      <div
        className={`${styles['act-job-head']} py-md-2 mt-3 mt-md-3 jobs-resp-card`}
      >
        <HeadingComponent title="Opportunities for you" />
      </div>
      {/* dashboard cards */}
      <TabsDasboard />
    </div>
  )
}

export default Jobs
