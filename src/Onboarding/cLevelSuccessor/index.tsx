// pages/onboarding/ceo.tsx
import React, { useState, useEffect } from 'react'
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
import { getDashboarddata } from '../../pages/api/dashboard'
import { getBottomTitle, saveData } from '../../pages/api/onboarding'
import BackIcon from '../../Components/Common/BackIcon'
import UserProfile from '../../Components/Common/UserProfile'
import { useDispatch } from 'react-redux'
import { setTitle } from '../../stores/slices/buildprofileSlice'
import {
  isuserLoggedIn,
  scrollTop,
  showToast,
} from '../../Components/Common/Methods'
import Head from 'next/head'
const CLevelSuccessor = (props: VideoTypeProps) => {
  const { setIsVideoSmall } = props
  const dispatch = useDispatch()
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
  const [bottomTitle, setBottomTitle] = useState<string | null>(null)
  const stepTitles: Record<number, string> = {
    1: 'My Direct Manager is',
    2: 'My Role is',
    3: 'Industry Group of my Company',
    4: 'My company’s Annual Revenue is',
    5: 'Number of employees in my company',
    6: 'I have been in my role for',
  }
  useEffect(() => {
    if (isuserLoggedIn()) {
      if (typeof window !== 'undefined') {
        const userDetails = JSON.parse(
          localStorage.getItem('userDetails') || '',
        )
        const batchNo = userDetails?.batch_number - 1 || ''
        getDashboarddata(batchNo)
          .then((res: any) => {
            if (
              res &&
              res.data &&
              res.data.answersdata &&
              res.data.answersdata.length > 0
            ) {
              const newData: { [key: string]: any } = {}
              res.data.answersdata.forEach((answer: any) => {
                newData[answer.question_id] = {
                  _id: answer._id,
                  user_id: answer.user_id,
                  question_id: answer.question_id,
                  key_attribute: answer.key_attribute,
                  answer_type: answer.answer_type,
                  answer: answer.answer,
                  sec_data: answer.sec_data,
                  user_token: answer.user_token,
                  createdAt: answer.createdAt,
                  updatedAt: answer.updatedAt,
                  __v: answer.__v,
                }
              })

              setAllData(newData)
            } else {
              console.log('No data found')
            }
          })
          .catch((err) => console.error('Error fetching dashboard data:', err))
      }
    }
  }, [])

  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (router?.query?.data) {
      setCurrentStep(6)
      setAllData(router.query.data ? JSON.parse(router.query.data as any) : '')
    }
  }, [router.query])

  const handleNextStep = () => {
    if (question.answer && typeof question.answer !== 'object') {
      const reqBody = {
        user_id: tempUserId,
        ...question,
      }
      setLoading(true)
      saveData(reqBody)
        .then((res: any) => {
          if (
            res?.data?.data[0]?.key_attribute ===
              'industry-group-of-my-company-3' ||
            res?.data?.data?.key_attribute === 'industry-group-of-my-company-3'
          ) {
            localStorage.setItem('industry', JSON.stringify(res.data))
          }
          if (
            res?.data?.data[0]?.answer_type === 'revenue' ||
            res?.data?.data?.answer_type === 'revenue' ||
            res?.data?.data?.answer_type === 'cLRevenue'
          ) {
            localStorage.setItem('revenue', res?.data?.data?.answer)
          }
          if (stepTitles[currentStep]) {
            dispatch(setTitle(stepTitles[currentStep]))
          }
          if (currentStep < totalSteps) {
            setCurrentStep(currentStep + 1)
          } else {
            if (!isuserLoggedIn()) {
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
            } else {
              router.push({
                pathname: `/registration/createAccount`,
              })
            }
          }
          scrollTop()
        })
        .catch(() => {
          showToast('Unauthorized, Please try again')
          router.push('/')
        })
        .finally(() => setLoading(false))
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

  const [role, setRole] = useState<any>()

  useEffect(() => {
    const fetchBottomTitle = async () => {
      try {
        setLoading(true)
        const response = await getBottomTitle()
        if (response?.data) {
          console.log('response', response?.data)
          setBottomTitle(response.data.onboarding.bottomText)
        } else {
          console.error('No data found in response:', response)
        }
      } catch (error) {
        console.error('Error fetching bottom title:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchBottomTitle()
  }, [])

  return (
    <>
      {data.length > 0 ? (
        <div
          id="div"
          className={`${styles.act_onboardContent} ${styles.act_onboardContent__steps} position-relative`}
        >
          <ProgressBar totalSteps={totalSteps} currentStep={currentStep} />
          <Head>
            <title>Actualized | Onboarding</title>
          </Head>

          <div className={`${styles.act_stepscontainer}`}>
            {currentStep > 0 && (
              <div className="d-flex justify-content-between  align-items-center">
                <div className={styles.act_backBtn} onClick={handlePrevStep}>
                  <BackIcon />
                </div>
                <UserProfile role={role?.[0]?.value} />
              </div>
            )}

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
                setRole={setRole}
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
              style={{ pointerEvents: `${loading ? 'none' : 'unset'}` }}
            >
              {loading ? 'Loading...' : 'Continue'}
            </button>
            <p className={`${styles.act_usbased} fs-18`}>
              {/* Actualized is currently available exclusively to executives based
              in the US */}
              {bottomTitle}
            </p>
            <p className="fs-18">
              Not sure how Actualized works?{' '}
              <Link
                className="act-link act-link--pri text-capitalize"
                href={'/contact'}
              >
                {' '}
                Explore here
              </Link>
            </p>
          </div>
        </div>
      ) : (
        <h1
          style={{ width: 'fit-content' }}
          className="act-textgradient--slide mx-auto mt-5"
        >
          Loading...
        </h1>
      )}
    </>
  )
}

export default CLevelSuccessor
