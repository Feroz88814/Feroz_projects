import React, { useState } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import ProgressBar from '../../Onboarding/Common/ProgressBar'
// import Step from '../../Onboarding/Common/StepComponent'
// import Commonpage from '../../Buildprofile/commonpages/common1'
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
import Datafetch from '../../Buildprofile/DataFetching'
import Image from 'next/image'
import ThanksImage from '../../../public/images/Companies/thanks.gif'
import Registration from '../commonpages/registration'
import VerifyOTP from '../commonpages/verifyotp'
import VerifyEmail from '../commonpages/verifyemail'
import AllSet from '../../Buildprofile/commonpages/allset'
import BackIcon from '../../Components/Common/BackIcon'
import { showToast, useWindowSize } from '../../Components/Common/Methods'
import {
  createCompany,
  updateCompany,
} from '../../pages/api/companiesOnboarding'
import CompanyProfile from '../../Components/Common/UserProfile/CompanyProfile'
import { useDispatch } from 'react-redux'
import { setTitle } from '../../stores/slices/buildprofileSlice'
const PrivatePage = () => {
  const router = useRouter()
  const totalSteps = 14 
  const [currentStep, setCurrentStep] = useState(1)
  const dispatch = useDispatch()
  const [alldata, setAllData] = useState<any>()
  const [dataset, setDataset] = useState<any>()
  const [showError, setshowError] = useState<any>()
  const [ownerEmail, setOwneremail] = useState('')
  const [errorComp, setErrorComp] = useState<any>()
  const handleNextStep = () => {
    if (currentStep === 6) {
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
        createCompany(reqbody)
          .then((res: any) => {
            if (res.data.success) {
              if (currentStep < totalSteps) {
                setCurrentStep(currentStep + 1)
                setDataset('')
              }
            } else showToast(res.data.message)
          })
          .catch(() => showToast('Error while saving data'))
      } else {
        const reqbody = {
          ...dataset,
          flow: 'company',
        }
        updateCompany(reqbody)
          .then((res: any) => {
            if (res.data.success) {
              if (currentStep < totalSteps) {
                setCurrentStep(currentStep + 1)
                setDataset('')
                setErrorComp('')
                if (currentStep === 7) {
                  dispatch(setTitle('Your company annual revenue is:'))
                }
                if (currentStep === 8) {
                  dispatch(setTitle('Your company operates in:'))
                }
                if (currentStep === 9) {
                  dispatch(setTitle('The CEO leading your company is:'))
                }
                if (currentStep === 10) {
                  dispatch(setTitle('Number of employees in your company'))
                }
                if (currentStep === 11) {
                  dispatch(
                    setTitle(
                      'Number of employees reporting to the CEO (C-Suit)',
                    ),
                  )
                }
                if (currentStep === 12) {
                  dispatch(
                    setTitle(
                      'Revenue Growth (CAGR) of your company for the past 3 years?',
                    ),
                  )
                }
                if (currentStep === 13) {
                  dispatch(setTitle('Net Income of your company?'))
                }
              }
            }
          })
          .catch(() => showToast('Error while saving data'))
      }
    } else {
      if (currentStep === 9) {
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
      router.push(
        {
          pathname: `/buildprofile`,
          query: { data: daat, type: 'Private' },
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
  const { data, postdata } = Datafetch('private')
  const skipback = [14]

  const { width } = useWindowSize()
  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold
  return (
    <div
      className={`${styles.act_onboardContent} ${styles.act_onboardContent__steps} position-relative`}
    >
      {/* Steps container */}
      {currentStep > 6 && (
        <ProgressBar
          totalSteps={totalSteps - 6}
          currentStep={Math.max(Math.min(currentStep - 6, 8), 1)}
        />
      )}

      {/* steps */}
      <div
        className={
          (!isDesktop && currentStep === 3) || currentStep === 5
            ? 'mt-4'
            : `${styles.act_stepscontainer}`
        }
      >
        {!skipback.includes(currentStep) ? (
          // <div className={styles.act_backBtn} onClick={handlePrevStep}>
          //   <BackIcon />
          // </div>
          <div className="d-flex justify-content-between align-items-center">
            <div className={styles.act_backBtn} onClick={handlePrevStep}>
              <BackIcon />
            </div>
            {currentStep === 14 && <CompanyProfile />}
          </div>
        ) : currentStep === 14 ? (
          <Image
            src={ThanksImage} // Specify the path to your image
            alt="Description of the image"
            width={200} // Set the width of the image
            height={200} // Set the height of the image
          />
        ) : (
          ''
        )}
        {currentStep === 1 && (
          <Commonpage2
            data={data[1]}
            handleSelectedvalues={handleSelectedvalues}
            alldata={alldata}
          />
        )}
        {currentStep === 2 && (
          <Commonpage3
            data={data[0]}
            handleSelectedvalues={handleSelectedvalues}
            alldata={alldata}
          />
        )}
        {currentStep === 3 && (
          <Registration customNextStep={customNextStep} email={ownerEmail} />
        )}
        {currentStep === 4 && <VerifyOTP />}
        {currentStep === 5 && (
          <VerifyEmail
            customNextStep={customNextStep}
            ownerEmail={ownerEmail}
          />
        )}
        {currentStep === 6 && <AllSet />}
        {currentStep === 7 && (
          <Step1
            data={postdata[6]}
            handleSelectedvalues={handleSelectedvalues}
            alldata={alldata}
          />
        )}
        {currentStep === 8 && (
          <Step2
            data={postdata[5]}
            handleSelectedvalues={handleSelectedvalues}
            alldata={alldata}
          />
        )}
        {currentStep === 9 && (
          <Step3
            handleSelectedvalues={handleSelectedvalues}
            alldata={alldata}
            errors={errorComp}
            setErrorComp={setErrorComp}
          />
        )}
        {currentStep === 10 && (
          <Step4
            data={postdata[3]}
            handleSelectedvalues={handleSelectedvalues}
            alldata={alldata}
          />
        )}
        {currentStep === 11 && (
          <Step5
            data={postdata[2]}
            handleSelectedvalues={handleSelectedvalues}
            alldata={alldata}
          />
        )}
        {currentStep === 12 && (
          <Step6
            data={postdata[1]}
            handleSelectedvalues={handleSelectedvalues}
            alldata={alldata}
          />
        )}
        {currentStep === 13 && (
          <Step7
            data={postdata[0]}
            handleSelectedvalues={handleSelectedvalues}
            alldata={alldata}
          />
        )}
        {currentStep === 14 && <ThanksPage />}
        {showError && (
          <div style={{ color: 'red', marginTop: '-2rem' }}>
            <div>{showError}</div>
          </div>
        )}
      </div>
      {currentStep !== 3 && currentStep !== 4 && currentStep !== 5 && (
        <div className={styles.act_stepsFooter}>
          {currentStep === 14 ? (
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
              {/* {currentStep === 9 && (
                <button
                  className={`${styles.act_stepNext} act-btn act-border-pri-info gap-2`}
                  onClick={() => setCurrentStep(currentStep + 1)}
                >
                  Skip
                </button>
              )} */}
            </div>
          )}
          <p className={`${styles.act_usbased} fs-18`}>
            Actualized is currently available exclusively to companies based in
            the US
          </p>
          <p className="fs-18 mt-3">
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
  )
}

export default PrivatePage
