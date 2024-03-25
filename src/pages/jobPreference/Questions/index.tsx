import React, { useState } from 'react'
import Leftvideo from '../../../Onboarding/Common/leftVideo'
import styles from '../../../Onboarding/Common/Onboarding.module.scss'
import BackIcon from '../../../Components/Common/BackIcon'
import { useRouter } from 'next/router'
import Step1 from '../../../JobPreferences/Questions/Steps/step1'
import Step2 from '../../../JobPreferences/Questions/Steps/step2'
import Step3 from '../../../JobPreferences/Questions/Steps/step3'
import style from '../../../JobPreferences/jobpreference.module.css'
import { useRemoveBodyBorder } from '../../../Components/Common/Methods'

function JobPreference() {
  useRemoveBodyBorder()

  React.useEffect(() => {
    setIsVideoSmall(true)
  }, [])
  const totalSteps = 3 // Update this based on the total number of steps
  const [currentStep, setCurrentStep] = useState(1)
  const [isVideoSmall, setIsVideoSmall] = React.useState(false)
  const router = useRouter()

  const handleNextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    } else {
      // If on the last step, navigate to the registration page
      router.push('/jobPreference/Success')
    }
  }
  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    } else {
      router.push('/jobPreference')
    }
  }

  return (
    <div
      className={`${styles.act_gridsplit} ${
        isVideoSmall ? styles['split-small'] : ''
      }`}
    >
      <Leftvideo />
      {/* <Questions /> */}
      <div className={style.glbl_stepfrm}>
        <div className={` ${style.job_questions}`}>
          <div className={style.back_img} onClick={handleBack}>
            <BackIcon />
          </div>
          <div className="container">
            {currentStep === 1 && <Step1 fromStep />}
            {currentStep === 2 && <Step2 />}
            {currentStep === 3 && <Step3 />}

            {/* Render Allset component after all steps */}
            <div>
              <button
                className={`${styles.act_stepNext} act-btn act-btn-primary fs-16`}
                onClick={handleNextStep}
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default JobPreference
