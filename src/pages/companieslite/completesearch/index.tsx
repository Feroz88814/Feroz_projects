// pages/onboarding/role/[role].tsx
import React from 'react'
import Complete from '../../../Companydashboard/CompleteSearch'
import DashboardLayout from '../../../Companydashboard'
import BackIcon from '../../../Components/Common/BackIcon'
import HeadingComponent from '../../../Companydashboard/Common/Title'
import styles from '../../../Companydashboard/dashboard/dashboard.module.scss'
import style from '../../../Companydashboard/CompleteSearch/completeSearch.module.scss'


const CompleteSearch = () => {

  return  <DashboardLayout>
          <div className={`${style.back_space} d-flex`}>
              <div className={`${styles.act_backBtn} align-self-center`}>
                <BackIcon />
              </div>
              <div className={styles['act-dashboard-content']}>
                <HeadingComponent
                  title="Complete Search"
                />
              </div>
          </div>
        <Complete />
    </DashboardLayout>
}

export default CompleteSearch
