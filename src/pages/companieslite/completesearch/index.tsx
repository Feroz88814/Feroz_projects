// pages/onboarding/role/[role].tsx
import React, { useState } from 'react'
import SalaryPage from '../../../Companydashboard/dashboard/Csuit/CFO/CompleteSearch/salarydetails'
import PayentPage from '../../../Companydashboard/dashboard/Csuit/CFO/CompleteSearch/paymentdetails'
import CloseSearch from '../../../Companydashboard/dashboard/Csuit/CFO/CompleteSearch/closesearch'
import DashboardLayout from '../../../Companydashboard'
import { useRouter } from 'next/router'
import BackIcon from '../../../Components/Common/BackIcon'
import HeadingComponent from '../../../Companydashboard/Common/Title'
import styles from '../../../Companydashboard/dashboard/dashboard.module.scss'
import styleCard from '../../../Companydashboard/dashboard/Csuit/CFO/Tabsdasboard/tabsdashboard.module.scss'
import ProflieHead from '../../../Companydashboard/dashboard/Csuit/CFO/Profilehead'
import ProgressBar from '../../../Companydashboard/Common/ProgressBar'
const CompleteSearch = () => {
  const stepLabels = ['Enter Salary Details', 'Make Payment', 'Close Search']
  const router = useRouter()
  const totalSteps = 3
  const [currentStep, setCurrentStep] = useState(1)
  const handleNextStep = () => {
    console.log('Current step:', currentStep)
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }
  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    } else {
      router.push('/companieslite/officers/CFO')
    }
  }

  const [profileData1, setProfileData1] = useState<any>(null)
  React.useEffect(() => {
    const { profileData } = router.query
    if (profileData) {
      const parsedProfileData = Array.isArray(profileData)
        ? JSON.parse(profileData[0])
        : JSON.parse(profileData)
      setProfileData1(parsedProfileData)
    }
  }, [router.query])

  console.log('--feroz--', profileData1)

  return (
    <DashboardLayout>
      <div className={styles['act-dashboard-head']}>
        <div className={styles.act_backBtn} onClick={handlePrevStep}>
          <BackIcon />
        </div>
        <div className={styles['act-dashboard-content']}>
          <HeadingComponent title="Complete Search" />
        </div>
      </div>
      <div className={`${styleCard['act-profile-grid']}`}>
        <div className={`${styleCard['act-cardtab-content']} col-md-12`}>
          <ProflieHead
            title="James Chapman"
            subTitle="Chief Financial Officer"
            email="jameschapman@meditech.org"
            showButtons={false}
          />
          <div className="m-4 d-flex justify-content-around">
            <div className="act-border-rec col-md-10 ">
              <ProgressBar
                currentStep={currentStep}
                stepLabels={stepLabels}
                textAlign={false}
              />
              {currentStep === 1 && (
                <SalaryPage
                  handleNextStep={handleNextStep}
                  shortlistedId={
                    (profileData1 && profileData1[0]?.shortlisted_id) || null
                  }
                />
              )}
              {currentStep === 2 && <PayentPage />}
              {currentStep === 3 && <CloseSearch />}
              {/* {currentStep !== 3 && (
                <div className={`d-flex justify-content-center mt-4`}>
                  <button
                    type="submit"
                    className={`${styles.act_stepNext} act-btn act-btn-primary fs-16 mt-0`}
                    onClick={handleNextStep}
                  >
                    Save & Next
                  </button>
                </div>
              )} */}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default CompleteSearch
