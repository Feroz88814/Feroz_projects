import React, { useState } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import ProgressBar from '../../Onboarding/Common/ProgressBar'
// import Step from '../../Onboarding/Common/StepComponent'
import Commonpage from '../../Buildprofile/commonpages/common1'
import Commonpage2 from '../../Buildprofile/commonpages/common2'
import Commonpage3 from '../../Buildprofile/commonpages/common3'
import Step1 from '../../Buildprofile/Steps/step1'
import Step2 from '../../Buildprofile/Steps/step2'
import Step3 from '../../Buildprofile/Steps/step3'
import Step4 from '../../Buildprofile/Steps/step4'
import Step5 from '../../Buildprofile/Steps/step5'
import Step6 from '../../Buildprofile/Steps/step6'
import Step7 from '../../Buildprofile/Steps/step7'
import ThanksPage from '../../Buildprofile/Steps/thankspage'
// import { useWindowSize } from '../../Components/Common/Methods'
// import { VideoTypeProps } from '../../Components/Common/commonTypes'
import Datafetch from '../../Buildprofile/DataFetching'
import Image from 'next/image'
import ThanksImage from '../../../public/images/Companies/thanks.gif'
import Registration from '../commonpages/registration'
import VerifyOTP from '../commonpages/verifyotp'
import VerifyEmail from '../commonpages/verifyemail'
import AllSet from '../../Buildprofile/commonpages/allset'
import BackIcon from '../../Components/Common/BackIcon'
import {
  createCompany,
  updateCompany,
} from '../../pages/api/companiesOnboarding'
import CompanyProfile from '../../Components/Common/UserProfile/CompanyProfile'
import { showToast, useWindowSize } from '../../Components/Common/Methods'
import { useDispatch } from 'react-redux'
import { setTitle } from '../../stores/slices/buildprofileSlice'
const PublicPage = () => {
  const router = useRouter()
  const totalSteps = 15 // Update this based on the total number of steps
  const [currentStep, setCurrentStep] = useState(1)
  const [alldata, setAllData] = useState<any>()
  const [dataset, setDataset] = useState<any>()
  const [showError, setshowError] = useState<any>()
  const [ownerEmail, setOwneremail] = useState('')
  const [errorComp, setErrorComp] = useState<any>()
  const dispatch = useDispatch()
  const handleNextStep = () => {

    if (currentStep === 7) {
      dispatch(setTitle('Allset'))
      setCurrentStep(currentStep + 1)
    }
    if (
      dataset &&
      Object.values(dataset).every(
        (value: any) =>
          value !== undefined &&
          value !== '' &&
          (typeof value === 'string' ? value.trim() !== '' : value !== ''),
      )
    ) {
      if (currentStep < 6) {
        const reqbody = {
          ...dataset,
          flow: 'company',
        }
        createCompany(reqbody).then((res) => {
          if (res.data.success) {
            if (currentStep < totalSteps) {
              setCurrentStep(currentStep + 1)
              setDataset('')
            }
          } else showToast(res.data.message)
        })
      } else {
        const reqbody = {
          ...dataset,
          flow: 'company',
        }
        updateCompany(reqbody)
          .then((res: any) => {
            if (res.data.success) {
              if (currentStep < totalSteps) {
                if (currentStep === 13) {
                  dispatch(setTitle('ThanksPage'))
                  setCurrentStep(15)
                } else {
                  setCurrentStep(currentStep + 1)
                }
                setDataset('')
                setErrorComp('')
                  //Step-based titles
                if (currentStep === 8) {
                  dispatch(setTitle('Your company annual revenue is:'))
                }
                if (currentStep === 9) {
                  dispatch(setTitle('Your company operates in:'))
                }
                if (currentStep === 10) {
                  dispatch(setTitle('The CEO leading your company is:'))
                }
                if (currentStep === 11) {
                  dispatch(setTitle('Number of employees in your company'))
                }
                 if (currentStep === 12) {
                  dispatch(setTitle('Number of employees reporting to the CEO (C-Suit)'))
                }
                 if (currentStep === 13) {
                  dispatch(setTitle('Revenue Growth (CAGR) of your company for the past 3 years?'))
                }
               
              }
            } else showToast(res.data.message)
          })
          .catch(() => alert('Error while saving data'))
      }
    } else {
      if (currentStep === 10) {
        setshowError('')
        const error = {
          ceo_name:
            dataset?.ceo_name === '' || dataset?.ceo_name === undefined
              ? `CEO's Name is required`
              : dataset?.ceo_name?.trim() === ''
                ? `Invalid CEO's Name`
                : '',
          company_overview:
            dataset?.company_overview === '' ||
            dataset?.company_overview === undefined
              ? `Company overview is required`
              : dataset?.company_overview?.trim() === ''
                ? `Invalid Company overview`
                : '',
        }
        setErrorComp(error)
      } else {
        setshowError('This field is required')
      }
    }
  }
  const handleSelectedvalues = (values: any) => {
    const dataValues = { ...alldata, ...values }
    setDataset(values)
    setAllData(dataValues)
    setshowError('')
  }

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    } else {
      //router.push('/buildprofile')
      const daat: any = router?.query?.data
      //const selected = daat?.length > 0 ? JSON.parse(daat) : ''
      router.push(
        {
          pathname: `/buildprofile`,
          query: { data: daat, type: 'Public' },
        },
        `/buildprofile`,
      )
    }
  }
  const customNextStep = (steps: number, val: string) => {
    setCurrentStep(steps)
    setOwneremail(val)
  }
  const goToPortfolio = () => {
    router.push('/companieslite/portfolio')
  }
  const { data, postdata } = Datafetch('public')
  // const { width } = useWindowSize()
  // const desktopWidthThreshold = 768
  // const isDesktop = width >= desktopWidthThreshold
  const { width } = useWindowSize()
  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold
  return (
    <div
      className={`${styles.act_onboardContent} ${styles.act_onboardContent__steps} position-relative`}
    >
      {/* Steps container */}

      {currentStep > 7 && currentStep !== 15 && (
        <ProgressBar
          totalSteps={totalSteps - 7}
          currentStep={Math.min(Math.max(currentStep - 7, 1), 9)}
        />
      )}

      {/* steps */}
      <div className={`${styles.act_stepscontainer} mt-0`}>
        {currentStep !== 15 && currentStep !== 7 ? (
          <div className="d-flex justify-content-between align-items-center">
            <div className={styles.act_backBtn} onClick={handlePrevStep}>
              <BackIcon />
            </div>
            {currentStep > 7 && <CompanyProfile />}
          </div>
        ) : currentStep === 15 ? (
          <>
            <div className="d-flex justify-content-between align-items-center">
              <div className={styles.act_backBtn}></div>
              <CompanyProfile />
            </div>
            {isDesktop && (
              <Image
                src={ThanksImage}
                alt="Description of the image"
                width={200}
                height={200}
                style={{ marginLeft: '-45px' }}
              />
            )}
          </>
        ) : (
          ''
        )}
        {currentStep === 1 && (
          <Commonpage
            data={data[2]}
            handleSelectedvalues={handleSelectedvalues}
            customNextStep={customNextStep}
            alldata={alldata}
          />
        )}
        {currentStep === 2 && (
          <Commonpage2
            data={data[1]}
            handleSelectedvalues={handleSelectedvalues}
            alldata={alldata}
          />
        )}
        {currentStep === 3 && (
          <Commonpage3
            data={data[0]}
            handleSelectedvalues={handleSelectedvalues}
            alldata={alldata}
          />
        )}
        {currentStep === 4 && (
          <Registration
            customNextStep={customNextStep}
            email={ownerEmail}
            companyType="public"
          />
        )}
        {currentStep === 5 && <VerifyOTP />}
        {currentStep === 6 && (
          <VerifyEmail
            customNextStep={customNextStep}
            ownerEmail={ownerEmail}
            companyType="public"
          />
        )}
        {currentStep === 7 && <AllSet />}
        {currentStep === 8 && postdata && (
          <Step1
            data={postdata[6]}
            handleSelectedvalues={handleSelectedvalues}
            alldata={alldata}
            dollarIcon="$"
          />
        )}
        {currentStep === 9 && (
          <Step2
            data={postdata[5]}
            handleSelectedvalues={handleSelectedvalues}
            alldata={alldata}
          />
        )}
        {currentStep === 10 && (
          <Step3
            handleSelectedvalues={handleSelectedvalues}
            alldata={alldata}
            errors={errorComp}
            setErrorComp={setErrorComp}
          />
        )}
        {currentStep === 11 && (
          <Step4
            data={postdata[3]}
            handleSelectedvalues={handleSelectedvalues}
            alldata={alldata}
          />
        )}
        {currentStep === 12 && (
          <Step5
            data={postdata[2]}
            handleSelectedvalues={handleSelectedvalues}
            alldata={alldata}
          />
        )}
        {currentStep === 13 && (
          <Step6
            data={postdata[1]}
            handleSelectedvalues={handleSelectedvalues}
            alldata={alldata}
          />
        )}
        {currentStep === 14 && (
          <Step7
            data={postdata[0]}
            handleSelectedvalues={handleSelectedvalues}
            alldata={alldata}
          />
        )}
        {currentStep === 15 && (
          <div className={styles.act_stepsthanks}>
            <ThanksPage />
          </div>
        )}
        {showError && (
          <div style={{ color: 'red', marginTop: '-2rem' }}>
            <div>{showError}</div>
          </div>
        )}
      </div>
      {currentStep !== 1 && currentStep !== 4 && currentStep !== 6 && (
        <div className={styles.act_stepsFooter}>
          {currentStep === 15 ? (
            <button
              className={`${styles.act_stepNext} act-btn act-btn-primary fs-16`}
              onClick={goToPortfolio}
              // disabled={currentStep === totalSteps}
            >
              Go to Portfolio
            </button>
          ) : (
            <div className="d-flex gap-3">
              <button
                className={`${styles.act_stepNext} act-btn act-btn-primary fs-16`}
                onClick={handleNextStep}
                // disabled={currentStep === totalSteps}
              >
                Continue
              </button>
              {/* {currentStep === 10 && (
                <button
                  className={`${styles.act_stepNext} act-btn act-border-pri-info gap-2`}
                  onClick={() => setCurrentStep(currentStep + 1)}
                >
                  Skip
                </button>
              )} */}
            </div>
          )}

          {currentStep !== 15 && (
            <div>
              <p className={`${styles.act_usbased} fs-18`}>
                Actualized is currently available exclusively to companies based
                in the US
              </p>
              <p className="fs-18 mt-4">
                Not sure how Actualized works?{' '}
                <Link
                  className="act-link act-link--pri text-capitalize"
                  href={'/contact'}
                >
                  {' '}
                  Explore here
                </Link>
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default PublicPage
