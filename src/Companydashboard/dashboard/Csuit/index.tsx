import React, { useState } from 'react'
import DashboardLayout from '../..'
import { useRouter } from 'next/router'
import HeadingComponent from '../../Common/Title'
import TableHeading from '../../Common/tableheading'
import styles from '../../../Companydashboard/dashboard/dashboard.module.scss'
import ProgressBar from '../../Common/ProgressBar'
import USAMapChart from '../../../Components/Common/MapChart'
import Datafetch from '../../../Onboarding/DataFetching'
import PageContent from './Pagecontent/pagecontent'
import PageContent2 from './Pagecontent/pagecontent2'
import PageContent3 from './Pagecontent/pagecontent3'
import PageContent4 from './Pagecontent/tablecontent'
// import * as Yup from 'yup'
import BackIcon from '../../../Components/Common/BackIcon'
const Executive = () => {
  const router = useRouter()
  const totalSteps = 4
  const [currentStep, setCurrentStep] = useState(1)
  const handleNextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const stepLabels = ['Role', 'Target Companies', 'Role Information']
  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    } else {
      router.push('/companieslite/executive')
    }
  }

  const handleViewSearch = () => {
    router.push(`/companieslite/roleslist`)
  }
  const { data } = Datafetch('c-suite-executive')

  return (
    <div>
      <DashboardLayout>
        <div
          className={
            currentStep === 4
              ? styles['act-table-head']
              : styles['act-dashboard-head']
          }
        >
          <div className={styles.act_backBtn} onClick={handlePrevStep}>
            <BackIcon />
          </div>
          {currentStep !== 4 ? (
            <div className={styles['act-dashboard-content']}>
              <HeadingComponent
                title="Acquire New C-Level Executive"
                subTitle="Let Actualized know your hiring preferences. We'll connect
                you with candidates that meet your criteria."
              />
            </div>
          ) : (
            <>
              <TableHeading
                title="Matched CFOs (30)"
                handlesearch={handleViewSearch}
              />
            </>
          )}
        </div>
        {currentStep === 4 && <PageContent4 data={data[0]} />}
        {currentStep !== 4 && (
          <div className={` d-flex justify-content-around gap-3 p-4`}>
            <div className={`${styles['squareBox']} border`}>
              <ProgressBar
                currentStep={currentStep}
                stepLabels={stepLabels}
                textAlign={true}
              />
              {currentStep === 1 && <PageContent data={data[0]} />}
              {currentStep === 2 && <PageContent2 data2={data[1]} />}
              {currentStep === 3 && <PageContent3 data2={data[1]} />}

              <div className={`${styles.act_stepsBtn} gap-3`}>
                {currentStep !== 1 && (
                  <button
                    className={`act-btn act-border-pri-info d-flex gap-2 `}
                    onClick={handlePrevStep}
                  >
                    Back
                  </button>
                )}

                <button
                  type="submit"
                  className={`${styles.act_stepNext} act-btn act-btn-primary fs-16 mt-0`}
                  onClick={handleNextStep}
                >
                  Save & Next
                </button>
              </div>
            </div>
            <div className={`${styles['squareBox']} w-100 border`}>
              <div className={styles.act_company_map}>
                <USAMapChart />
              </div>
            </div>
          </div>
        )}
      </DashboardLayout>
    </div>
  )
}

export default Executive
