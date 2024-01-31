import React, { useState } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import ProgressBar from '../Common/ProgressBar'
import Step from '../Common/StepComponent/step'
import Step1 from '../Ceo/Steps/Step1'
import Step2 from '../Ceo/Steps/Step2'
import Step3 from './Steps/Step3'
import Step4 from './Steps/Step4'
import { VideoTypeProps } from '../../Components/Common/commonTypes'
import { base_url } from '../../pages/api/base'
import axios from 'axios'

const CEOPage = (props: VideoTypeProps) => {
  const { setIsVideoSmall } = props

  const router = useRouter()
  const totalSteps = 4 // Update this based on the total number of steps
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

  const [data, setData] = useState<any>([])

  React.useEffect(() => {
    axios
      .post(base_url + '/csute-onboarding', { csutes: ['ceo'] })
      .then((res) => setData(res.data.data))
      .catch((err) => console.log(err.message))
  }, [])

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
          <Step1 setIsVideoSmall={setIsVideoSmall} data={data[0]} />
        </Step>

        <Step stepNumber={2} currentStep={currentStep}>
          <Step2 setIsVideoSmall={setIsVideoSmall} data={data[1]}/>
        </Step>

        <Step stepNumber={3} currentStep={currentStep}>
          <Step3 data={data[2]}/>
        </Step>

        <Step stepNumber={4} currentStep={currentStep}>
          <Step4 data={data[3]}/>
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

export default CEOPage
