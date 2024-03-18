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
import BackIcon from '../../Components/Common/BackIcon'

const CEOPage = (props: VideoTypeProps) => {
  const { setIsVideoSmall } = props

  const router = useRouter()
  const tempUserId = router?.query?.uId
  const totalSteps = 4 // Update this based on the total number of steps
  const [currentStep, setCurrentStep] = useState(1)
  const [showError, setshowError] = useState<any>()
  const [alldata, setAllData] = useState<any>([])
  const [question, setQuestion] = useState({
    question_id: '',
    answer_type: '',
    answer: '',
    key_attribute: '',
    sec_data: '',
  })
  if (router?.query?.tempId) {
    setCurrentStep(4)
    setAllData(router.query.data ? JSON.parse(router.query.data as any) : '')
  }
  const handleNextStep = () => {
    if (question.answer && typeof question.answer !== 'object') {
      const reqBody = {
        user_id: tempUserId,
        ...question,
      }

      saveData(reqBody)
        .then((res: any) => {
          console.log(
            res?.data?.data[0]?.key_attribute,
            'res?.data?.data[0]?.key_attribute',
          )
          if (
            res?.data?.data?.key_attribute === 'industry-group-of-my-company' ||
            res?.data?.data[0]?.key_attribute === 'industry-group-of-my-company'
          ) {
            localStorage.setItem('industry', JSON.stringify(res.data))
          }
          // console.log("res" , res?.data?.data[0]?.answer[0])
          if (
            res?.data?.data[0]?.answer_type === 'revenue' ||
            res?.data?.data?.answer_type === 'revenue'
          ) {
            localStorage.setItem('revenue', res?.data?.data?.answer)
          }
          if (currentStep < totalSteps) {
            setCurrentStep(currentStep + 1)
          } else {
            // If on the last step, navigate to the registration page
            //router.push('/registration')
            router.push(
              {
                pathname: `/registration`,
                query: {
                  uId: tempUserId,
                  data: JSON.stringify(alldata),
                  userType: 'CEO',
                },
              },
              `/registration`,
            )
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
    const dataArrya = { ...alldata }
    dataArrya[quesData.question_id] = quesData
    if (quesData.answer && typeof quesData.answer !== 'object') {
      setAllData(dataArrya)
    }
    setQuestion(quesData)
    setshowError('')
  }
  console.log(alldata, 'aaaaa')
  console.log('cominghere')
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
            <BackIcon />
          </div>
        )}

        <Step stepNumber={1} currentStep={currentStep}>
          <Step1
            setIsVideoSmall={setIsVideoSmall}
            data={data[0]}
            handleChangeQut={handleChangeQut}
            alldata={alldata}
          />
        </Step>

        <Step stepNumber={2} currentStep={currentStep}>
          <Step2
            setIsVideoSmall={setIsVideoSmall}
            data={data[1]}
            handleChangeQut={handleChangeQut}
            alldata={alldata}
          />
        </Step>

        <Step stepNumber={3} currentStep={currentStep}>
          <Step3
            data={data[2]}
            handleChangeQut={handleChangeQut}
            alldata={alldata}
          />
        </Step>

        <Step stepNumber={4} currentStep={currentStep}>
          <Step4
            data={data[3]}
            handleChangeQut={handleChangeQut}
            alldata={alldata}
            answerType="noofyears"
          />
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
