import React from 'react'
import DashboardLayout from '../DashboardLayout'
import styles from './jobs.module.scss'
import HeadingComponent from '../Common/Title'
import TabsDasboard from './Tabsdasboard'
// import Feedback from './Feedback'

const Jobs = () => {
  // const [showFeedback, setShowFeedback] = useState(true)

  // eslint-disable-next-line no-unused-vars
  // const toggleFeedback = () => {
  //   setShowFeedback(!showFeedback)
  // }

  return (
    <DashboardLayout>
      {/* {showFeedback ? ( */}
        {/* <Feedback /> */}
      {/* ) : ( */}
      <div>
        {/* main head */}
        <div className={`${styles['act-job-head']} py-md-2 mt-3 mt-md-3`}>
          <HeadingComponent title="Opportunities for you" />
        </div>
        {/* dashboard cards */}
        <TabsDasboard />
        {/* <Feedback /> */}
        
      </div>
      {/* )} */}
    </DashboardLayout>
  )
}

export default Jobs
