import React from 'react'
import ProfileComplete from '../../../Companydashboard/CompleteSearch/ProfileCard/profilecard'
import EmployeeComplete from '../../../Companydashboard/CompleteSearch/EmployeeForm/EmployeeForm'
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
          <div className={style.frame_pddg}>
            <ProfileComplete />
            <EmployeeComplete />
          </div>
    </DashboardLayout>
}

export default CompleteSearch
