// pages/onboarding/ceo.tsx
import React, { useState, useEffect } from 'react'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import Link from 'next/link'
import { useRouter } from 'next/router'
import axios from 'axios'
import { base_url } from '../../pages/api/base'
import Step from '../../Onboarding/Common/StepComponent/step'
import FirstStep from '../Common/Steps/step1'
import SecondStep from '../Common/Steps/step2'
import {
  getPortfolioexperience,
  getProfileDetails,
} from '../../pages/api/dashboard'
import { VideoTypeProps } from '../../Components/Common/commonTypes'
import Datafetch from '../../Onboarding/DataFetching'
import { getUserdetails, getUserType } from '../../pages/api/onboarding'
import BackIcon from '../../Components/Common/BackIcon'
import { isuserLoggedIn, showToast } from '../../Components/Common/Methods'
import UserProfile from '../../Components/Common/UserProfile'
import Head from 'next/head'
import ProgressBar from '../Common/ProgressBar'

interface ExistingProps extends VideoTypeProps {
  stepLabels: string[]
}
const Existing: React.FC<ExistingProps> = ({ setIsVideoSmall, stepLabels }) => {
  const userDetails = getUserType('userDetails')
  const { data } = Datafetch('c-suite-executive')
  const router = useRouter()
  const totalSteps = 2
  const [currentStep, setCurrentStep] = useState(1)
  const [users, SetUsers] = React.useState<any>()
  const [savedData, setSavedData] = useState<any>({})
  const [curCompany, setCurCompany] = useState<any>({})
  const [options, setOptions] = React.useState<any>([])
  const [workExp, setWorkExp] = useState<any>([])

  const roles = data[0]?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({ value: el.items, label: el.items }),
  )
  const myaccount = {
    personalInfo: {
      firstname: users?.first_name,
      lastname: users?.last_name !== null ? users?.last_name : '',
      roles: users?.user_type,
      phone: users?.phone,
      email: users?.user_email,
    },
    options: {
      roles: roles,
    },
  }
  React.useEffect(() => {
    if (!isuserLoggedIn()) {
      router.replace('/feedback/login')
    }
  }, [router])
  React.useEffect(() => {
    if (isuserLoggedIn()) {
      setLoading(true)
      getProfileDetails()
        .then((res) => {
          setSavedData(res?.data?.data[0])
          setCurCompany(res?.data?.data[0]?.userAnswers[0])
          setLoading(false)
        })
        .catch((err) => {
          !err.response ? showToast('Networ Error') : showToast(err.message)
        })
      //.finally(() => setLoading(false))
    }
  }, [])

  React.useEffect(() => {
    getUserdetails().then((res: any) => {
      SetUsers(res?.data?.data?.[0])
    })
  }, [])
  const [loading, setLoading] = useState(false)
  const [showModal, setShowModal] = useState(false)

  const handleNextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    } else {
      setShowModal(true)
    }
  }

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    } else {
      router.push('/feedback')
    }
  }

  const handleChangeQut = (quesData: any) => {}

  React.useEffect(() => {
    axios
      .post(base_url + '/csute-onboarding-eighty', {
        csutes: ['ceo'],
      })
      .then((res: any) => {
        const findOptions: any = res?.data?.data?.filter(
          (itm: any) => itm.keyAttr === 'my-top-three-achievements',
        )
        setOptions(findOptions)
      })
      .catch((err: any) => showToast(err.message))

    // setLoading(true)
    getPortfolioexperience()
      .then((res: any) => setWorkExp(res?.data?.data))
      .catch((err) => showToast(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <Head>
        <title>Actualized | Onboarding</title>
      </Head>
      {data.length > 0 ? (
        <div
          id="div"
          className={`${styles.act_onboardContent} ${styles.act_onboardContent__steps} position-relative`}
        >
          <div className={`${styles.progress_div} row`}>
            <ProgressBar
              currentStep={currentStep}
              stepLabels={stepLabels}
              textAlign={true}
            />
          </div>
          <div className={`${styles.act_stepscontainer}`}>
            {currentStep > 0 && (
              <div className="d-flex justify-content-between  align-items-center">
                <div className={styles.act_backBtn} onClick={handlePrevStep}>
                  <BackIcon />
                </div>
                <UserProfile />
              </div>
            )}

            <Step stepNumber={1} currentStep={currentStep}>
              <FirstStep
                savedData={savedData}
                setIsVideoSmall={setIsVideoSmall}
                curCompany={curCompany}
                handleChangeQut={handleChangeQut}
                data={myaccount}
              />
            </Step>

            <Step stepNumber={2} currentStep={currentStep}>
              <SecondStep
                userDetails={userDetails}
                achimentData={
                  workExp?.[0]?.totalExperienceByUserId?.[0]?.userData?.[0]
                    ?.achivements
                }
                data={options}
                successorRole={
                  workExp?.[0]?.totalExperienceByRole?.[0]?.userData?.[0]?.role
                }
                setIsVideoSmall={setIsVideoSmall}
                title={'Alex top 3 skills'}
                showModal={showModal}
                setShowModal={setShowModal}
              />
            </Step>
          </div>

          <div className={styles.act_stepsFooter}>
            <button
              className={`${styles.act_stepNext} act-btn act-btn-primary fs-16`}
              onClick={handleNextStep}
              style={{ pointerEvents: `${loading ? 'none' : 'unset'}` }}
            >
              {loading
                ? 'Loading...'
                : currentStep === totalSteps
                  ? 'Submit'
                  : 'Continue'}
            </button>
            <p className={`${styles.act_usbased} fs-18`}></p>
            <p className="fs-18">
              Not sure how Actualized works?{' '}
              <Link
                className="act-link act-link--pri text-capitalize"
                href={'/contact'}
              >
                Explore here
              </Link>
            </p>
          </div>
        </div>
      ) : (
        <h1
          style={{ width: 'fit-content' }}
          className="act-textgradient--slide mx-auto mt-5"
        >
          Loading...
        </h1>
      )}
    </>
  )
}

export default Existing
