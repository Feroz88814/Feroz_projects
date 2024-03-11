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
import { saveData } from '../../pages/api/onboarding'
import BackIcon from '../../Components/Common/BackIcon'

const CLevelSuccessor = (props: VideoTypeProps) => {
  const { setIsVideoSmall } = props

  const router = useRouter()
  const tempUserId = router?.query?.uId
  const totalSteps = 6 // Update this based on the total number of steps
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

  const handleNextStep = () => {
    if (question.answer && typeof question.answer !== 'object') {
      const reqBody = {
        user_id: tempUserId,
        ...question,
      }
      saveData(reqBody)
        .then((res: any) => {
          // console.log('fromclevel', res?.data?.data[0]?.key_attribute)
          if (
            res?.data?.data[0]?.key_attribute ===
              'industry-group-of-my-company-3' ||
            res?.data?.data?.key_attribute === 'industry-group-of-my-company-3'
          ) {
            sessionStorage.setItem('industry', JSON.stringify(res.data))
          }
          console.log(
            'fromclevel',
            res?.data?.data[0].answer[0],
            res?.data?.data[0]?.answer_type,
          )
          if (
            res?.data?.data[0]?.answer_type === 'cLRevenue' ||
            res?.data?.data[0]?.answer_type === 'revenue'
          ) {
            sessionStorage.setItem('revenue', res?.data?.data[0]?.answer[0])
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
                  userType: 'CLevelSuccessor',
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
  const handleChangeQut = (quesData: any) => {
    const dataArrya = { ...alldata }
    dataArrya[quesData.question_id] = quesData
    if (quesData.answer && typeof quesData.answer !== 'object') {
      setAllData(dataArrya)
    }
    setQuestion(quesData)
    setshowError('')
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
            <BackIcon />
          </div>
        )}

        {/* Main step */}
        <Step stepNumber={1} currentStep={currentStep}>
          <CStep1
            setIsVideoSmall={setIsVideoSmall}
            data={data[0]}
            manager={manager}
            setManager={setManager}
            handleChangeQut={handleChangeQut}
            alldata={alldata}
          />
        </Step>
        <Step stepNumber={2} currentStep={currentStep}>
          <CStep2
            setIsVideoSmall={setIsVideoSmall}
            manager={manager && manager[0]?.value}
            data={data[0]}
            handleChangeQut={handleChangeQut}
            alldata={alldata}
          />
        </Step>

        <Step stepNumber={3} currentStep={currentStep}>
          <CIndustry
            setIsVideoSmall={setIsVideoSmall}
            data={data[1]}
            handleChangeQut={handleChangeQut}
            alldata={alldata}
          />
        </Step>

        <Step stepNumber={4} currentStep={currentStep}>
          <CStep3
            setIsVideoSmall={setIsVideoSmall}
            data={data[2]}
            handleChangeQut={handleChangeQut}
            alldata={alldata}
          />
        </Step>

        <Step stepNumber={5} currentStep={currentStep}>
          <CStep4
            setIsVideoSmall={setIsVideoSmall}
            data={data[3]}
            handleChangeQut={handleChangeQut}
            alldata={alldata}
          />
        </Step>
        <Step stepNumber={6} currentStep={currentStep}>
          <CStep5
            setIsVideoSmall={setIsVideoSmall}
            data={data[4]}
            handleChangeQut={handleChangeQut}
            alldata={alldata}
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
          //disabled={currentStep === totalSteps}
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
