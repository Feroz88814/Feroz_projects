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
import { makePayment } from '../../api/companiesLite'
const CompleteSearch = () => {
  const stepLabels = ['Enter Salary Details', 'Make Payment', 'Close Search']
  const router = useRouter()
  const totalSteps = 3
  const [currentStep, setCurrentStep] = useState(1)
  const [paymentdetails, setPaymentDetails] = useState<any>()
  const [profileData1, setProfileData1] = useState<any>(null)

  const handleNextStep = () => {
    console.log('Current step:', currentStep)
    if (currentStep === 2) {
      const newRequest = {
        card_number: paymentdetails?.card_number,
        expiration_date: paymentdetails?.expire_date,
        first_name: paymentdetails?.user_name,
        last_name: paymentdetails?.last_name,
        amount_total: '1',
        card_type: 'debitcard',
        name_on_card: paymentdetails?.name_on_card,
        cvv: paymentdetails?.cvv,
      }
      makePayment(newRequest).then((res: any) => {
        console.log(res?.data)
      })
      console.log(paymentdetails, 'paymentdetails')
    } else {
      if (currentStep < totalSteps) {
        setCurrentStep(currentStep + 1)
      }
    }
  }
  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    } else {
      router.push('/companieslite/officers/CFO')
    }
  }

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
  console.log(paymentdetails, 'paymentdetails')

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
            title={profileData1?.[0]?.user_name}
            subTitle={profileData1?.[0]?.user_role}
            email={profileData1?.[0].user_email}
            showButtons={false}
            profileData1={profileData1}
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
              {currentStep === 2 && (
                <PayentPage
                  handleNextStep={handleNextStep}
                  setPaymentDetails={setPaymentDetails}
                />
              )}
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
