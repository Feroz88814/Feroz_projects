// pages/onboarding/role/[role].tsx
import React, { useEffect, useState } from 'react'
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
import { showToast } from '../../../Components/Common/Methods'
import Datafetch from '../../../Onboarding/DataFetching'
import { Gatekeeper } from '../../../Components/Common/GateKeeper'
import Head from 'next/head'
const CompleteSearch = () => {
  const stepLabels = ['Enter Salary Details', 'Make Payment', 'Close Search']
  const router = useRouter()
  const [currentRole, setCurrentRole] = useState<any>()
  const [currentType, setCurrentType] = useState<any>()
  const totalSteps = 3
  const [currentStep, setCurrentStep] = useState(1)
  const [profileData1, setProfileData1] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [resPayment, setRespayment] = useState<any>()
  const [pricingAmt, setPricingamt] = useState<any>()
  const [salaryDetails, setSalaryDetails] = useState<any>()
  const { data } = Datafetch('c-level-leader')
  const getPriceAmt = data?.filter(
    (va: any) => va.keyAttr === 'pricing-for-companies',
  )
  const getAmt = getPriceAmt?.[0]?.onboardingOption?.[0]?.text_content

  useEffect(() => {
    setCurrentType(router.query?.searchParams)
  }, [])

  useEffect(() => {
    setCurrentRole(router.query?.subTitle)
  }, [])
  useEffect(() => {
    setPricingamt(getAmt)
  }, [getAmt])
  const handleNextStep = (values?: any) => {
    if (currentStep === 2) {
      const newRequest = {
        card_number: values?.card_number,
        expiration_date: values?.expire_date,
        first_name: profileData1?.[0]?.user_name,
        last_name: profileData1?.[0]?.last_name || profileData1?.[0]?.user_name,
        amount_total: pricingAmt,
        card_type: 'debitcard',
        name_on_card: values?.name_on_card,
        search_id: profileData1?.[0]?.search_id,
        shortlisted_id: profileData1?.[0]?.shortlisted_id,
      }
      setLoading(true)
      makePayment(newRequest).then((res: any) => {
        if (res?.data?.success) {
          showToast('Payment is successful', 'success')
          setRespayment(res?.data?.data)
          setCurrentStep(currentStep + 1)
        } else {
          setLoading(false)
          showToast('Payment failed, please try again')
        }
      })
    } else {
      if (currentStep < totalSteps) {
        setCurrentStep(currentStep + 1)
      }
    }
  }
  const handlePrevStep = () => {
    if (currentStep > 2) {
      router.push(
        `/companieslite/officers/${currentType}/${profileData1?.[0]?.search_id}`,
      )
    } else if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    } else {
      router.push(
        `/companieslite/officers/${currentType}/${profileData1?.[0]?.search_id}`,
      )
    }
  }

  React.useEffect(() => {
    const { profileData } = router.query
    if (profileData) {
      const parsedProfileData = Array.isArray(profileData)
        ? JSON.parse(profileData[0])
        : JSON.parse(profileData)
      setProfileData1(parsedProfileData)
    } else {
      router.push('/companieslite/currentsearch')
    }
  }, [router.query])

  return (
    <Gatekeeper>
      <Head>
        <title>Actualized | Complete Search </title>
      </Head>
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
            <div className="m-3 d-flex justify-content-around">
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
                    setSalaryDetails={setSalaryDetails}
                    salaryDetails={salaryDetails}
                  />
                )}
                {currentStep === 2 && (
                  <PayentPage
                    handleNextStep={handleNextStep}
                    loading={loading}
                    pricingAmt={pricingAmt}
                  />
                )}
                {currentStep === 3 && (
                  <CloseSearch
                    title={currentRole}
                    resPayment={resPayment}
                    pricingAmt={pricingAmt}
                  />
                )}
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
    </Gatekeeper>
  )
}

export default CompleteSearch
