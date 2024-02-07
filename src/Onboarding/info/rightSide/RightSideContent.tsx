import { useRouter } from 'next/router'
import React from 'react'
import styles from '../../Common/Onboarding.module.scss'
import ProgressBar from '../../Common/ProgressBar'
import Step from '../../Common/StepComponent/step'
import Link from 'next/link'
import StepOne from '../StepOne'
import axios from 'axios'
import { base_url } from '../../../pages/api/base'

const RightSideContent = ({ setIsVideoSmall }: any) => {
  console.log('first', setIsVideoSmall)
  const router = useRouter()
  const totalSteps = 4 // Update this based on the total number of steps
  const [currentStep, setCurrentStep] = React.useState(1)

  const handleNextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    } else {
      router.back()
    }
  }

  const [data, setData] = React.useState<any[]>([])

  React.useEffect(() => {
    axios
      .post(base_url + '/csute-onboarding-eighty', {
        csutes: ['ceo'],
      })
      .then((res) => setData(res.data.data))
      .catch((err) => console.log(err.message))
  }, [])
console.log('raju',data)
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

        {/* Main step */}
        <Step stepNumber={1} currentStep={currentStep}>
          <StepOne data={data[0]} />
        </Step>
      </div>
      <div className={styles.act_stepsFooter}>
        <button
          className={`${styles.act_stepNext} act-btn act-btn-primary fs-16`}
          onClick={handleNextStep}
          // disabled={currentStep === totalSteps}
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

export default RightSideContent
