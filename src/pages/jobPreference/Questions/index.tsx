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
import axios from 'axios'
import { base_url } from '../../api/base'

function JobPreference({ data, error }: any) {
  useRemoveBodyBorder()

  const totalSteps = 3
  const [currentStep, setCurrentStep] = useState(1)

  const router = useRouter()

  const handleNextStep = () => {
    if (currentStep < totalSteps) setCurrentStep(currentStep + 1)
    else router.push('/jobPreference/Success')
  }

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
    else router.push('/jobPreference')
  }

  if (error) {
    return (
      <h1 className="text-center w-100 h-100 my-5">
        something went wrong please refresh the page
      </h1>
    )
  }

  return (
    <div className={`${styles.act_gridsplit} ${styles['split-small']}`}>
      <Leftvideo />

      <div className={style.glbl_stepfrm}>
        <div className={` ${style.job_questions}`}>
          <div className={style.back_img} onClick={handleBack}>
            <BackIcon />
          </div>
          <div className="container">
            {currentStep === 1 && <Step1 data={data[1]} />}
            {currentStep === 2 && <Step2 data={data[2]} />}
            {currentStep === 3 && <Step3 data={data[3]} />}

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
export async function getServerSideProps() {
  try {
    const response = await axios.post(`${base_url}/job-preferences`)
    const data = response.data.data
    return { props: { data } }
  } catch (error: any) {
    return { props: { error: error.message } }
  }
}
