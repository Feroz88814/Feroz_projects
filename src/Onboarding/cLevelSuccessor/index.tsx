// pages/onboarding/ceo.tsx
import React, { useState } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
// import step from '../Common/StepComponent/step';
import ProgressBar from '../Common/ProgressBar'
import Step from '../Common/StepComponent/step'
import CStep1 from '../cLevelSuccessor/Steps/CStep1'
import CStep2 from '../cLevelSuccessor/Steps/CStep2'
import CIndustry from '../cLevelSuccessor/Steps/CIndustry'
import CStep3 from '../cLevelSuccessor/Steps/CStep3'
import CStep4 from '../cLevelSuccessor/Steps/CStep4'
import CStep5 from '../cLevelSuccessor/Steps/CStep5'
import { VideoTypeProps } from '../../Components/Common/commonTypes'
import Datafetch from '../DataFetching'

const CLevelSuccessor = (props: VideoTypeProps) => {
  const { setIsVideoSmall } = props

  const router = useRouter()
  const totalSteps = 6 // Update this based on the total number of steps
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
  const { data } = Datafetch('c-level-successor')

  const [manager, setManager] = useState<any>()

  return (
    <div
      className={`${styles.act_onboardContent} ${styles.act_onboardContent__steps} position-relative`}
    >
      {/* Steps container */}
      <ProgressBar totalSteps={totalSteps} currentStep={currentStep} />

      {/* steps */}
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

        {/* Main step */}
        <Step stepNumber={1} currentStep={currentStep}>
          <CStep1
            setIsVideoSmall={setIsVideoSmall}
            data={data[0]}
            manager={manager}
            setManager={setManager}
          />
        </Step>
        <Step stepNumber={2} currentStep={currentStep}>
          <CStep2
            setIsVideoSmall={setIsVideoSmall}
            manager={manager&&manager[0]?.value}
            data={data[0]}
          />
        </Step>

        <Step stepNumber={3} currentStep={currentStep}>
          <CIndustry setIsVideoSmall={setIsVideoSmall} data={data[1]} />
        </Step>

        <Step stepNumber={4} currentStep={currentStep}>
          <CStep3 setIsVideoSmall={setIsVideoSmall} data={data[2]} />
        </Step>

        <Step stepNumber={5} currentStep={currentStep}>
          <CStep4 setIsVideoSmall={setIsVideoSmall} data={data[3]} />
        </Step>
        <Step stepNumber={6} currentStep={currentStep}>
          <CStep5 setIsVideoSmall={setIsVideoSmall} data={data[4]} />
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
            {' '}
            Explore here
          </Link>
        </p>
      </div>
    </div>
  )
}

export default CLevelSuccessor
