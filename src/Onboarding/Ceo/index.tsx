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
import Datafetch from '../DataFetching'
import { saveData } from '../../pages/api/onboarding'

const CEOPage = (props: VideoTypeProps) => {
  const { setIsVideoSmall } = props

  const router = useRouter()
  const tempUserId = router?.query?.uId
  const totalSteps = 4 // Update this based on the total number of steps
  const [currentStep, setCurrentStep] = useState(1)
  const [showError, setshowError] = useState<any>()
  const [question, setQuestion] = useState({
    question_id: '',
    answer_type: '',
    answer: '',
  })
  const handleNextStep = () => {
    if (question.answer && typeof question.answer !== 'object') {
      const reqBody = {
        user_id: tempUserId,
        ...question,
      }

      saveData(reqBody)
        .then((res: any) => {
          console.log('res', res.data)
          if (currentStep < totalSteps) {
            setCurrentStep(currentStep + 1)
          } else {
            // If on the last step, navigate to the registration page
            router.push('/registration')
          }
        })
        .catch((error) => console.log('error', error))
    } else {
      setshowError('This field is required')
    }
  }

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    } else {
      router.push('/onboarding')
    }
  }

  const { data } = Datafetch('ceo')

  const handleChangeQut = (quesData: any) => {
    setQuestion(quesData)
    setshowError('')
  }
  console.log(question, 'questionquestion')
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

        <Step stepNumber={1} currentStep={currentStep}>
          <Step1
            setIsVideoSmall={setIsVideoSmall}
            data={data[0]}
            handleChangeQut={handleChangeQut}
          />
        </Step>

        <Step stepNumber={2} currentStep={currentStep}>
          <Step2
            setIsVideoSmall={setIsVideoSmall}
            data={data[1]}
            handleChangeQut={handleChangeQut}
          />
        </Step>

        <Step stepNumber={3} currentStep={currentStep}>
          <Step3 data={data[2]} handleChangeQut={handleChangeQut} />
        </Step>

        <Step stepNumber={4} currentStep={currentStep}>
          <Step4 data={data[3]} handleChangeQut={handleChangeQut} />
        </Step>
        {showError && (
          <div style={{ color: 'red', marginTop: '-2rem' }}>
            <div>{showError}</div>
          </div>
        )}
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

export default CEOPage
