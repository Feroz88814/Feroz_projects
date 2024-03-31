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
import { showToast } from '../../../Components/Common/Methods'
import { base_url } from '../../api/base'
import { jobpreferenceQuetions } from '../../../pages/api/dashboard' // Import the function to get auth token

function JobPreference({ data, error }: any) {
  useRemoveBodyBorder()

  const totalSteps = 3
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedJobRoles, setSelectedJobRoles] = useState<any[]>([])
  const [step2Selection, setStep2Selection] = useState<any[]>([])
  const [sliderRangeValue, setSliderRangeValue] = useState<[number, number]>([
    0, 0,
  ]) // State for slider range value
  const [loading, setLoading] = useState(false) // State for button loading state
  const router = useRouter()

  const isButtonDisabled = () => {
    if (currentStep === 1) {
      return selectedJobRoles.length === 0 // Disable button if no job roles are selected
    } else if (currentStep === 2) {
      return step2Selection.length === 0 // Disable button if no companies are selected
    } else {
      return false // Enable button for step 3
    }
  }

  const handleNextStep = async () => {
    setLoading(true) // Set loading state to true when button is clicked
    try {
      if (currentStep < totalSteps) setCurrentStep(currentStep + 1)
      else {
        // If it's the last step, send the accumulated values in the API call
        const data = {
          job_role: selectedJobRoles, // Assuming selectedJobRoles is an array of selected job roles
          job_companies: step2Selection, // Assuming step2Selection is an array of selected companies
          job_total_compenstion: sliderRangeValue[0], // Assuming sliderRangeValue[0] is the minimum value of compensation
        }

        // Make the API call and handle response
        const res = await jobpreferenceQuetions(data)
        if (res.data.success) {
          setTimeout(() => {
            router.push('/jobPreference/Success')
          }, 2000)
        } else {
          showToast(res.data.message)
        }
      }
    } catch (error) {
      console.error('Error:', error)
      alert(error)
    } finally {
      setLoading(false) // Set loading state to false when API call is completed
    }
  }

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
    else router.push('/jobPreference')
  }

  const handleJobRoleSelectChange = (selectedValues: any[]) => {
    setSelectedJobRoles(selectedValues)
  }

  const handleStep2SelectChange = (selectedValues: any[]) => {
    setStep2Selection(selectedValues)
  }

  const handleSliderRangeChange = (value: [number, number]) => {
    setSliderRangeValue(value)
  }

  if (error) {
    return (
      <h1 className="text-center w-100 h-100 my-5">
        Something went wrong. Please refresh the page.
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
            {currentStep === 1 && (
              <Step1
                data={data[1]}
                onSelectChange={handleJobRoleSelectChange}
              />
            )}
            {currentStep === 2 && (
              <Step2 data={data[2]} onSelectChange={handleStep2SelectChange} />
            )}
            {currentStep === 3 && (
              <Step3
                data={data[3]}
                onSliderRangeChange={handleSliderRangeChange}
              />
            )}

            <div>
              <button
                className={`${styles.act_stepNext} act-btn act-btn-primary fs-16`}
                onClick={handleNextStep}
                disabled={loading || isButtonDisabled()} // Disable button when loading state is true or required values are not selected
              >
                {loading
                  ? 'Loading...'
                  : currentStep === totalSteps
                    ? 'Submit'
                    : 'Continue'}{' '}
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
