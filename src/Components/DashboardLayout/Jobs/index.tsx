import React from 'react'
import DashboardLayout from '../DashboardLayout'
import styles from './jobs.module.scss'
import HeadingComponent from '../Common/Title'
import TabsDasboard from './Tabsdasboard'

const Jobs = () => {
  // const [showFeedback, setShowFeedback] = useState(true)

  // eslint-disable-next-line no-unused-vars
  // const toggleFeedback = () => {
  //   setShowFeedback(!showFeedback)
  // }
  const [user, setUser] = React.useState<any>(null);
  React.useEffect(() => {

    if (typeof window !== 'undefined') {
      const userDetails: any = localStorage.getItem('userDetails');
      setUser(JSON.parse(userDetails));

    }
  }, []);
  console.log("anillll", user);
  return (
    <DashboardLayout>
      {/* {showFeedback ? ( */}
      {/* <Feedback /> */}
      {/* ) : ( */}
      <div>
        {/* main head */}
        <div className={`${styles['act-job-head']} py-md-2 mt-3 mt-md-3 jobs-resp-card`}>
          <HeadingComponent title="Opportunities for you" />
        </div>
        {/* dashboard cards */}
        <TabsDasboard />

      </div>
      {/* )} */}
    </DashboardLayout>
  )
}

export default Jobs
