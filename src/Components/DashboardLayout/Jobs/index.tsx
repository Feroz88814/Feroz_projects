import React from 'react'
import styles from './jobs.module.scss'
import HeadingComponent from '../Common/Title'
import TabsDasboard from './Tabsdasboard'
import { useRemoveBodyBorder } from '../../Common/Methods'
import Head from 'next/head'

const Jobs = () => {
  useRemoveBodyBorder()
  return (
    <div>
      <Head>
        <title>Actualized | Jobs</title>
      </Head>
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
