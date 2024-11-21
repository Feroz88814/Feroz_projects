// pages/onboarding/ceo.tsx
import React, { useState, useEffect } from 'react'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import Link from 'next/link'
import { useRouter } from 'next/router'
import ProgressBar from '../Common/ProgressBar'
import Step from '../Common/StepComponent/step'
import FirstStep from './steps/FirstStep'
import SecondStep from './steps/SecondStep'
import ThirdStep from '../cSuiteExecutive/steps/Thirdstep'
import FourthStep from '../cSuiteExecutive/steps/FourthStep'
import FifthStep from '../cSuiteExecutive/steps/FifthStep'
import { VideoTypeProps } from '../../Components/Common/commonTypes'
import { getDashboarddata } from '../../pages/api/dashboard'
import Datafetch from '../DataFetching'
import { getBottomTitle, saveData, updateUserdetails } from '../../pages/api/onboarding'
import BackIcon from '../../Components/Common/BackIcon'
import {
  isuserLoggedIn,
  scrollTop,
  showToast,
} from '../../Components/Common/Methods'
import UserProfile from '../../Components/Common/UserProfile'
import Head from 'next/head'
const CsuiteExecutive = (props: VideoTypeProps) => {
  const { setIsVideoSmall } = props

  const router = useRouter()
  const tempUserId = router?.query?.uId
  const totalSteps = 5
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
    const [bottomTitle, setBottomTitle] = useState<string | null>(null);

  useEffect(() => {
    if (router?.query?.data) {
      setCurrentStep(5)
      setAllData(router.query.data ? JSON.parse(router.query.data as any) : '')
    }
  }, [router.query])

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
                  user_profile_id: answer.user_profile_id,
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
            res?.data?.data?.key_attribute ===
              'industry-group-of-my-company-2' ||
            res?.data?.data[0]?.key_attribute ===
              'industry-group-of-my-company-2'
          ) {
            localStorage.setItem('industry', JSON.stringify(res.data))
          }

          if (
            res?.data?.data[0]?.answer_type === 'revenue' ||
            res?.data?.data?.answer_type === 'revenue' ||
            res?.data?.data?.answer_type === 'Crevenue'
          ) {
            localStorage.setItem('revenue', res?.data?.data?.answer)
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
                    userType: 'CSuiteExecutive',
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
          if (currentStep === 1) {
            updateUserdetails()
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
  const { data } = Datafetch('c-suite-executive')

  useEffect(() => {
    const fetchBottomTitle = async () => {
      try {
        setLoading(true);
        const response = await getBottomTitle();
        if (response?.data) {
          console.log('response', response?.data);
          setBottomTitle(response.data.onboarding.bottomText);
        } else {
          console.error('No data found in response:', response);
        }
      } catch (error) {
        console.error('Error fetching bottom title:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBottomTitle();
  }, []);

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
                <UserProfile />
              </div>
            )}

            <Step stepNumber={1} currentStep={currentStep}>
              <FirstStep
                data={data[0]}
                handleChangeQut={handleChangeQut}
                alldata={alldata}
              />
            </Step>

            <Step stepNumber={2} currentStep={currentStep}>
              <SecondStep
                setIsVideoSmall={setIsVideoSmall}
                data={data[1]}
                handleChangeQut={handleChangeQut}
                alldata={alldata}
              />
            </Step>

            <Step stepNumber={3} currentStep={currentStep}>
              <ThirdStep
                setIsVideoSmall={setIsVideoSmall}
                data={data[2]}
                dollarIcon="$"
                handleChangeQut={handleChangeQut}
                alldata={alldata}
              />
            </Step>

            <Step stepNumber={4} currentStep={currentStep}>
              <FourthStep
                data={data[3]}
                handleChangeQut={handleChangeQut}
                alldata={alldata}
              />
            </Step>

            <Step stepNumber={5} currentStep={currentStep}>
              <FifthStep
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

export default CsuiteExecutive
