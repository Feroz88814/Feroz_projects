// JobPreference component

import React, { useEffect, useState } from 'react'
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
import { createSearchCompanyData } from '../../api/companiesLite'
import { updateUserdetails } from '../../api/onboarding'
import ModalOverlay from '../../../Onboarding/Common/screenOverlay'
import Head from 'next/head'

function JobPreference({ data }: any) {
  useRemoveBodyBorder()
  const totalSteps = 3
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedJobRoles, setSelectedJobRoles] = useState<any[]>([])
  const [defaultRole, setDefaultRole] = useState<any[]>([])
  const [step2Selection, setStep2Selection] = useState<any>()
  const [defaultCompanies, setDefaultCompanies] = useState<any>([])
  const [sliderRangeValue, setSliderRangeValue] = useState<[number, number]>([
    0, 0,
  ])
  const [loading, setLoading] = useState(false)
  const [loader, setLoader] = useState(true)
  const router = useRouter()

  const isButtonDisabled = () => {
    if (currentStep === 1) {
      return selectedJobRoles?.length === 0 // Disable button if no job roles are selected
    } else if (currentStep === 2) {
      return step2Selection?.length > 0 ? false : true // Disable button if no companies are selected
    } else {
      return false // Enable button for step 3
    }
  }

  const addCompany = async (newCompy: any) => {
    const reqBody = {
      name: newCompy,
    }
    createSearchCompanyData(reqBody)
      .then((res) => console.log(res.data.message, 'success'))
      .catch((err) => console.log(err.message))
  }

  const handleNextStep = async () => {
    setLoading(true)
    let selectedComp: any = []
    step2Selection && step2Selection !== undefined
      ? Object.keys(step2Selection).map(async (key: any) => {
          selectedComp.push(step2Selection[key]?.value?.trim())
          if (step2Selection[key]?.verified === false) {
            await addCompany(step2Selection[key]?.value?.trim())
          }
        })
      : defaultCompanies
        ? selectedComp.push(...defaultCompanies)
        : []
    try {
      if (currentStep < totalSteps) {
        setDefaultRole(
          selectedJobRoles
            ? Object.keys(selectedJobRoles).map(
                (key: any) => selectedJobRoles[key]?.value,
              )
            : defaultRole,
        )
        setDefaultCompanies(selectedComp)
        const data = {
          job_role: selectedJobRoles
            ? Object.keys(selectedJobRoles).map(
                (key: any) => selectedJobRoles[key]?.value,
              )
            : defaultRole,
          job_companies: selectedComp || '',
          job_total_compenstion: sliderRangeValue[0] || '',
        }

        jobpreferenceQuetions(data).then(() => {
          setCurrentStep(currentStep + 1)
        })
      } else {
        const data = {
          job_role: selectedJobRoles
            ? Object.keys(selectedJobRoles).map(
                (key: any) => selectedJobRoles[key]?.value,
              )
            : defaultRole,
          job_companies: selectedComp,
          job_total_compenstion: sliderRangeValue[0],
        }

        const res = await jobpreferenceQuetions(data)
        if (res.data.success) {
          showToast('Job preferences saved successfully!', 'success')
          setTimeout(() => {
            router.push('/jobPreference/Success')
          }, 1000)
        } else {
          showToast(res.data.message)
        }
      }
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
    else router.push('/jobPreference')
  }

  useEffect(() => {
    updateUserdetails().then((res: any) => {
      const getJobPref = res?.data?.data?.[0].job_preference?.[0]
      setDefaultRole(getJobPref?.job_role)
      setDefaultCompanies(getJobPref?.job_companies)
      setSliderRangeValue([
        getJobPref?.job_total_compenstion,
        getJobPref?.job_total_compenstion,
      ])
      setLoader(false)
    })
  }, [])
  return (
    <div className={`${styles.act_gridsplit} ${styles['split-small']}`}>
      <Leftvideo />
      <Head>
        <title>Actualized | Job Preferences</title>
      </Head>
      <div className={style.glbl_stepfrm}>
        <div className={` ${style.job_questions}`}>
          <div className={style.back_img} onClick={handleBack}>
            <BackIcon />
          </div>
          <div className="container p-0">
            {currentStep === 1 && (
              <Step1
                data={data[1]}
                selectedJobRoles={selectedJobRoles}
                onSelectChange={setSelectedJobRoles}
                defaultRole={defaultRole}
              />
            )}
            {currentStep === 2 && (
              <Step2
                data={data[2]}
                step2Selection={step2Selection}
                onSelectChange={setStep2Selection}
                defaultCompanies={defaultCompanies}
              />
            )}
            {currentStep === 3 && (
              <Step3
                data={data[3]}
                sliderRangeValue={sliderRangeValue}
                onSliderRangeChange={setSliderRangeValue}
              />
            )}

            <div>
              <button
                className={`${styles.act_stepNext} act-btn act-btn-primary fs-16`}
                onClick={handleNextStep}
                disabled={loading || isButtonDisabled()}
              >
                {loading ? 'Loading...' : 'Continue'}
              </button>
            </div>
          </div>
        </div>
        {loader && <ModalOverlay />}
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
