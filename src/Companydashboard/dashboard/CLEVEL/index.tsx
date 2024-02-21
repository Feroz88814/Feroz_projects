import React, { useState } from 'react'
import DashboardLayout from '../../../Companydashboard'
import { useRouter } from 'next/router'
import HeadingComponent from '../../../Companydashboard/Common/Title'
import styles from '../../../Companydashboard/dashboard/dashboard.module.scss'
import ProgressBar from '../../../Companydashboard/Common/ProgressBar'

import Datafetch from '../../../Onboarding/DataFetching'
// import IndustryGroup from '../../../Buildprofile/DataFetching'
// import companyMap from '../../../../public/images/dashboard/company_map.png'
// import PageContent from './Pagecontent/pagecontent'
// import PageContent2 from './Pagecontent/pagecontent2'
// import PageContent3 from './Pagecontent/pagecontent3'
// import * as Yup from 'yup'
import BackIcon from '../../../Components/Common/BackIcon'
import USAMapChart from '../../../Components/Common/MapChart'
import PageContent from '../Csuit/Pagecontent/pagecontent'
import PageContent2 from '../Csuit/Pagecontent/pagecontent2'
const Executive = () => {
  console.log('Rendering Insights')

  const router = useRouter()
  const totalSteps = 5
  const [currentStep, setCurrentStep] = useState(1)
  const handleNextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    } else {
      // If on the last step, navigate to the registration page
      router.push('/registration')
    }
  }

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    } else {
      router.push('/companieslite/executive')
    }
  }
  const { data } = Datafetch('c-suite-executive')

  return (
    <div>
      <DashboardLayout>
        <div className={styles['act-dashboard-head']} onClick={handlePrevStep}>
          <div className={styles.act_backBtn}>
            <BackIcon />
          </div>
          <div className={styles['act-dashboard-content']}>
            <HeadingComponent title="Acquire New C-Level Executive" />
            <p>
              Let Actualized know your hiring preferences. We&apos;ll connect
              you with candidates that meet your criteria.
            </p>
          </div>
        </div>

        <div className={styles.squareBoxesContainer}>
          <div className={styles.squareBox}>
            <ProgressBar currentStep={currentStep} />
            {currentStep === 1 && <PageContent data={data[0]} />}
            {currentStep === 2 && <PageContent2 data2={data[1]} />}
            {currentStep === 3 && <PageContent data2={data[1]} />}

            <div className={`${styles.act_stepsBtn}`}>
              <button
                type="submit"
                className={`${styles.act_stepNext} act-btn act-btn-primary fs-16 mt-0`}
                onClick={handleNextStep}
              >
                Save & Next
              </button>
            </div>
          </div>
          <div className={styles.squareBox}>
            {/* <div className={styles.act_company_map}>
            {' '}
            <Image
              src={companyMap}
              alt="dashboardIcon"
              width={580}
              height={334}
            />
          </div> */}
            <USAMapChart />
          </div>
        </div>
      </DashboardLayout>
    </div>
  )
}

export default Executive
