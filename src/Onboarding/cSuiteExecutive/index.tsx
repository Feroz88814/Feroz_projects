// pages/onboarding/ceo.tsx
import React, { useState } from 'react'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import Link from 'next/link'
import { useRouter } from 'next/router'
import ProgressBar from '../Common/ProgressBar'
import Step from '../Common/StepComponent/step'
import FirstStep from './steps/FirstStep'
import SecondStep from './steps/SecondStep'
import ThirdStep from '../Ceo/Steps/Step2'
import FourthStep from '../cSuiteExecutive/steps/FourthStep'
import FifthStep from '../cSuiteExecutive/steps/FifthStep'
import { VideoTypeProps } from '../../Components/Common/commonTypes'
import Datafetch from '../DataFetching'

const CsuiteExecutive = (props: VideoTypeProps) => {
  const { setIsVideoSmall } = props

  const router = useRouter()
  const totalSteps = 5
  const [currentStep, setCurrentStep] = useState(1)

  const handleNextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    } else {
      router.push('/onboarding')
    }
  }
  const { data } = Datafetch('c-suite-executive')

  return (
    <div
      className={`${styles.act_onboardContent} ${styles.act_onboardContent__steps} position-relative`}
    >
      <ProgressBar totalSteps={totalSteps} currentStep={currentStep} />

      <div className={`${styles.act_stepscontainer}`}>
        {currentStep > 0 && (
          <div className={styles.act_backBtn} onClick={handlePrevStep}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M20 12H4M4 12L10 18M4 12L10 6"
                stroke="#717176"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
        )}

        <Step stepNumber={1} currentStep={currentStep}>
          <FirstStep data={data[0]} />
        </Step>

        <Step stepNumber={2} currentStep={currentStep}>
          <SecondStep setIsVideoSmall={setIsVideoSmall} data={data[1]} />
        </Step>

        <Step stepNumber={3} currentStep={currentStep}>
          <ThirdStep setIsVideoSmall={setIsVideoSmall} data={data[2]} />
        </Step>

        <Step stepNumber={4} currentStep={currentStep}>
          <FourthStep data={data[3]} />
        </Step>

        <Step stepNumber={5} currentStep={currentStep}>
          <FifthStep data={data[4]} />
        </Step>
      </div>

      <div className={styles.act_stepsFooter}>
        <button
          className={`${styles.act_stepNext} act-btn act-btn-primary fs-16`}
          onClick={handleNextStep}
          disabled={currentStep === totalSteps}
        >
          Continue
        </button>

        <p className="fs-18">
          Not sure how Actualized works?{' '}
          <Link className="act-link act-link--pri text-capitalize" href={'/'}>
            Explore here
          </Link>
        </p>
      </div>
    </div>
  )
}

export default CsuiteExecutive
