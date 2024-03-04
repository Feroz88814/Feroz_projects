import React from 'react'
import DashboardLayout from '../../Companydashboard'
import GreetCard from './GreetCard'
import RecentNews from './RecentNews'
import styles from './news.module.scss'

const News = () => {
  console.log('Rendering Insights')
  return (
    <div className={styles.news}>
      <DashboardLayout>
        <section className={styles.newsec}>
            <GreetCard date="Monday, 24th December" greeting="Good evening, John" />
            <RecentNews />
        </section>
      </DashboardLayout>
    </div>
  )
}

export default News
