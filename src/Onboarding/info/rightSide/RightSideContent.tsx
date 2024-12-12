import { useRouter } from 'next/router'
import React, { useEffect, useState } from 'react'
import styles from '../../Common/Onboarding.module.scss'
//import ProgressBar from '../../Common/ProgressBar'
import CustomProgressBar from '../../Common/ProgressBar/CustomProgressBar'
import Step from '../../Common/StepComponent/step'
import Link from 'next/link'
import ScreenWithBarGraph from '../ScreenWithBarGraph'
import axios from 'axios'
import { base_url } from '../../../pages/api/base'
import IndustriesInCareer from '../IndustriesInCareer'
// import EmployeesInCompany from '../EmployeesInCompany'
import TopAcheivements from '../TopAcheivements'
import ComingSoonScreenSlider from '../ComingSoonScreenWithRange'
import EverLedAnIpo from '../EverLedAnIpo'
import NetImpact from '../NetImpact'
//import ScreenWithSpeedometer from '../ScreenWithSpeedometer'
import ComingSoonWithInput from '../ComingSoonWithInput'
import CapturedValues from '../CapturedValues'
import SuccessMsgPage from '../SuccessMsgPage'
import BackIcon from '../../../Components/Common/BackIcon'
import UserProfile from '../../../Components/Common/UserProfile'
import { getDashboarddata } from '../../../pages/api/dashboard'
// import Image from 'next/image'
// import rightArrow from '../../../../public/images/svg/rightArrow.svg'
import {
  getUserType,
  getUserdetails,
  saveData,
} from '../../../pages/api/onboarding'
import { scrollTop, showToast } from '../../../Components/Common/Methods'
import AnnualSalary from './AnnualSalary'
import Head from 'next/head'
import ComingSoonScreenSliderTabs from '../comingSoonScreenWithRangeTabs'

const RightSideContent = ({ setIsVideoSmall }: any) => {
  const router = useRouter()
  const totalSteps = 32
  const [currentStep, setCurrentStep] = React.useState(1)
  const [showError, setshowError] = useState<any>()
  const [alldata, setAllData] = useState<any>([])
  //const [allnewdata, setAllNewData] = useState<any>([])
  const [loading, setLoading] = useState(false)
  const [question, setQuestion] = useState({
    question_id: '',
    answer_type: '',
    answer: '',
    key_attribute: '',
    sec_data: '',
  })
  const [industry, setIndustry] = useState<any>()
  const [revenue, setRevenue] = useState<any>()
  // we need to change it in later stage
  const [data, setData] = React.useState<any[]>([])
  const userRole = getUserType('user')
  const userType =
    userRole !== 'CEO' ? userRole?.match(/\((.*?)\)/)?.[1] : 'CEO'

  const isIndustryGroup =
    router?.query?.info ===
      'during-my-career-i-have-worked-in-these-industry-groups'
      ? true
      : false

  const [user, setUser] = useState<any>(null)

  const publicSlugs = data.map((item) => item.keyAttr)

  const privateSlugs = data.map((el) => el.keyAttr)
  privateSlugs.splice(2, 1, data[data?.length - 1]?.keyAttr)

  const pageSlugs = [
    //slicing is for last screen is using in step 3
    ...(user?.company_type?.toLowerCase() === 'public'
      ? publicSlugs
      : privateSlugs
    )?.slice(0, -1),
    'all-values',
    'ready-to-go',
  ]

  React.useEffect(() => {
    const pageIndex = pageSlugs.findIndex((x) => x === router.query.info)
    setCurrentStep(pageIndex + 1)
    scrollTop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, router.query.info])

  useEffect(() => {
    const fromIndustry: any = localStorage.getItem('industry')
    const fromRevenue: any = localStorage.getItem('revenue')
    setIndustry(JSON.parse(fromIndustry))
    setRevenue(fromRevenue)
  }, [])

  React.useLayoutEffect(() => {
    let storedData = ''
    if (typeof window !== 'undefined') {
      storedData =
        localStorage.getItem('80%data') &&
        JSON.parse(localStorage.getItem('80%data') || '')
    }
    if (storedData) {
      // const isURLValueStored = Object.values(storedData).some(
      //   (obj: any) => obj.key_attribute === router.query.info,
      // )
      // console.log('raj', isURLValueStored)
      // if (data.length > 2 && !isURLValueStored) {
      //   router.push(`/onboarding/${router.query.role}/${pageSlugs[0]}`)
      //   console.log('raj done')
      //   return
      // }
      const pageIndex = pageSlugs.findIndex((x) => x === router.query.info)
      setCurrentStep(pageIndex + 1)
      setAllData(storedData)
    } else {
      userType
        ? router.push(`/onboarding/${userType}/${pageSlugs[0]}`)
        : router.push('/login')
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, router.query.info, currentStep])

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const userDetails =
        localStorage.getItem('userDetails') &&
        JSON.parse(localStorage.getItem('userDetails') || '')
      const batchNo = userDetails?.batch_number - 1 || ''
      getDashboarddata(batchNo)
        .then((res: any) => {
          if (
            res &&
            res.data &&
            res.data.answersdata &&
            res.data.answersdata.length > 0
          ) {
            //localStorage.setItem('80%data', JSON.stringify(res.data.answersdata))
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
  }, [])

  // useEffect(() => {
  //   if (typeof window !== 'undefined') {
  //     getDashboarddata()
  //       .then((res: any) => {
  //         if (
  //           res &&
  //           res.data &&
  //           res.data.answersdata &&
  //           res.data.answersdata.length > 0
  //         ) {
  //           //localStorage.setItem('80%data', JSON.stringify(res.data.answersdata))
  //           const newData: { [key: string]: any } = {}
  //           res.data.answersdata.forEach((answer: any) => {
  //             newData[answer.question_id] = {
  //               _id: answer._id,
  //               user_id: answer.user_id,
  //               question_id: answer.question_id,
  //               key_attribute: answer.key_attribute,
  //               answer_type: answer.answer_type,
  //               answer: answer.answer,
  //               sec_data: answer.sec_data,
  //               user_token: answer.user_token,
  //               createdAt: answer.createdAt,
  //               updatedAt: answer.updatedAt,
  //               __v: answer.__v,
  //             }
  //           })
  //           setAllNewData(newData)
  //         } else {
  //           console.log('No data found')
  //         }
  //       })
  //       .catch((err) => console.error('Error fetching dashboard data:', err))
  //   }
  // }, [router.query.info])

  const [percentShare, setPercentShare] = useState<any>(null)
  const handleNextStep = () => {
    if (percentShare) {
      const enteredValues = Object.entries(percentShare[0]).map(
        ([key, value]) => [key, value === '' ? '0' : value],
      )
      const modifiedObject = Object.fromEntries(enteredValues)
      const num: any = Object.values(modifiedObject).reduce(
        (acc: any, cum: any) => +acc + +cum,
        0,
      )
      if (num === 100) setPercentShare([modifiedObject])
      if (
        (num > 100 || num < 100) &&
        (question.answer_type === 'annualCashbonus' ||
          question.answer_type === 'companyPerformance' ||
          question.answer_type === 'annualStockGrant' ||
          question.answer_type === 'performanceBasedStock')
      ) {
        showToast('percentage share must be equal to 100')
        return
      }
    }
    if (
      (typeof question.answer !== 'object' &&
        question.answer_type !== 'workedInindustry') ||
      (Array.isArray(question.answer) &&
        question.answer.length > 0 &&
        (question.answer_type === 'workedInindustry' ||
          question.answer_type === 'topAcheivement')) ||
      (question?.answer !== null &&
        Array.isArray(question.answer) &&
        question.answer?.[0])
    ) {
      const reqBody = {
        ...question,
        flow: '80',
      }
      setLoading(true)
      saveData(reqBody)
        .then((res: any) => {
          if (res?.data?.success) {
            setLoading(false)
            if (currentStep < totalSteps) {
              // Added new condition to skip the steps - on 25/04/2024
              if (currentStep === 7) {
                setCurrentStep(currentStep + 1)
                router.push(`/onboarding/${userType}/${pageSlugs[16]}`)
              } else if (
                currentStep === 3 &&
                user?.company_type?.toLowerCase() === 'private'
              ) {
                setCurrentStep(currentStep + 1)
                router.push(`/onboarding/${userType}/${pageSlugs[4]}`)
              }
              // else if (
              //   currentStep === 20 &&
              //   user?.company_type?.toLowerCase() === 'public'
              // ) {
              //   setCurrentStep(currentStep + 2)
              //   router.push(`/onboarding/${userType}/${pageSlugs[21]}`)
              // }
              else if (currentStep === 22) {
                setCurrentStep(currentStep + 1)
                router.push(`/onboarding/${userType}/${pageSlugs[24]}`)
              } else {
                setCurrentStep(currentStep + 1)
                router.push(`/onboarding/${userType}/${pageSlugs[currentStep]}`)
              }
              localStorage.setItem('80%data', JSON.stringify(alldata))
            } else {
              router.push('/registration')
            }
          } else {
            setLoading(false)
            showToast('Unauthorized, Please try again')
            //router.push('/')
          }
        })
        .catch((error) => {
          setLoading(false)
          showToast('error ' + error.message)
        })
    } else {
      setshowError('This field is required')
    }
  }
  const handlePrevStep = () => {
    // Added new condition to skip the steps - Kiruba on 25/04/2024
    if (currentStep === 17) {
      setCurrentStep(7)
      router.push(`/onboarding/${userType}/${pageSlugs[6]}`)
    } else if (
      currentStep === 5 &&
      user?.company_type?.toLowerCase() === 'private'
    ) {
      setCurrentStep(2)
      router.push(`/onboarding/${userType}/${pageSlugs[2]}`)
    }
    //  else if (
    //   currentStep === 22 &&
    //   user?.company_type?.toLowerCase() === 'public'
    // ) {
    //   setCurrentStep(currentStep - 1)
    //   router.push(`/onboarding/${userType}/${pageSlugs[19]}`)
    // }
    else if (currentStep === 25) {
      setCurrentStep(currentStep + 1)
      router.push(`/onboarding/${userType}/${pageSlugs[21]}`)
    } else if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
      router.push(`/onboarding/${userType}/${pageSlugs[currentStep - 2]}`)
    } else {
      router.push(`/registration/createAccount`)
    }
  }

  const [annualCashBonus, setAnnualCashBonus] = React.useState([
    { individual_perfomance: '', company_performance: '', other: '' },
  ])

  const [companyPerformance, setCompanyPerformance] = useState([
    { profit_growth: '', revenue_growth: '', other: '' },
  ])

  const [annualStockGrant, setAnnualStockGrant] = useState([
    { time_vested_portion: '', performance_linked_portion: '', other: '' },
  ])

  const [performanceBasedStock, setPerformanceBasedStock] = useState([
    { revenue_growth: '', TSR_based: '', other: '' },
  ])

  const handleChangeQut = (quesData: any) => {
    const dataArrya = { ...alldata }
    dataArrya[quesData.question_id] = quesData

    if (
      (quesData?.answer !== null &&
        typeof quesData.answer !== 'object' &&
        question.answer_type !== 'workedInindustry') ||
      (quesData?.answer !== null &&
        Array.isArray(question.answer) &&
        quesData?.answer?.length > 0 &&
        (quesData.answer_type === 'workedInindustry' ||
          quesData.answer_type === 'topAcheivement'))
    ) {
      setAllData(dataArrya)
    }
    setQuestion(quesData)
    setshowError('')
  }
  React.useEffect(() => {
    axios
      .post(base_url + '/csute-onboarding-eighty', {
        csutes: ['ceo'],
      })
      .then((res) => setData(res.data.data))
      .catch((err) => showToast(err.message))
    // clearSession()
  }, [])

  React.useEffect(() => {
    // const user = getUserType('user')
    // const userType = user?.match(/\((.*?)\)/)?.[1]
    if (userType) {
      getUserdetails()
        .then((res) => {
          setUser(res.data.data[0])
          localStorage.setItem(
            'userDetails',
            JSON.stringify(res?.data?.data?.[0]),
          )
        })
        .catch((err) => showToast(err.message))
    }
  }, [])

  const skippablePages = [
    20 - 1,
    21 - 1,
    23 - 1,
    24 - 1,
    25 - 1,
    26 - 1,
    27 - 1,
    28 - 1,
    29 - 1,
  ]

  const handleSkipStep = () => {
    var ansObj: any = question?.answer?.[0]
    if (typeof question?.answer === 'object') {
      for (let key in ansObj) {
        if (ansObj.hasOwnProperty(key) && !ansObj[key]) {
          ansObj[key] = '-'
        }
      }
      const reqBody = {
        ...question,
        answer: [ansObj],
        flow: '80',
      }
      saveData(reqBody)
        .then(() => {
          if (currentStep > 1) {
            //Skipking steps - 25/04/2024
            if (currentStep === 22) {
              setCurrentStep(currentStep + 1)
              router.push(`/onboarding/${userType}/${pageSlugs[24]}`)
            }
            // else if (
            //   currentStep === 20 &&
            //   user?.company_type?.toLowerCase() === 'public'
            // ) {
            //   setCurrentStep(currentStep + 1)
            //   router.push(`/onboarding/${userType}/${pageSlugs[21]}`)
            // }
            else {
              setCurrentStep(currentStep + 1)
              router.push(`/onboarding/${userType}/${pageSlugs[currentStep]}`)
            }
          }
        })
        .catch((err) => console.log(err))
    } else {
      if (currentStep > 1) {
        setCurrentStep(currentStep + 1)

        userType
          ? router.push(`/onboarding/${userType}/${pageSlugs[currentStep]}`)
          : router.push('/login')
      }
    }
  }

  if (pageSlugs.length > 3 && !pageSlugs.includes(router.query.info)) {
    return (
      <div className="mx-auto mt-5 text-center">
        <h1>Not Found</h1>
        <Link href="/">Go to Home</Link>
      </div>
    )
  }

  const gotoDashboard = () => {
    localStorage.removeItem('80%data')
    router.push('/executive-dashboard/dashboard')
  }

  console.log('data[25 - 1]', data[25 - 1])

  return (
    <>
      <Head>
        <title>Actualized | Onboarding</title>
      </Head>

      {data.length > 0 ? (
        <div
          id="div"
          className={`${styles.act_onboardContent} position-relative
       ${isIndustryGroup
              ? styles.act_onboardContent__changes
              : styles.act_onboardContent__steps
            } ${currentStep === 30 ? 'd-flex justify-content-around' : ''}`}
        >
          {currentStep !== 31 && currentStep !== 30 && (
            <>
              <div className={`${styles.progress_div} row`}>
                <div
                  className={`${styles.progress_prece} col-6 position-relative`}
                >
                  {/* spliting arrow  */}
                  <div className={styles.progressBarArrow}>
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M5.5 0H0.5L6 6L0.5 12H5.5L11.5 6L5.5 0Z"
                        fill="white"
                      />
                    </svg>
                  </div>
                  {/* spliting arrow  */}
                  <CustomProgressBar
                    totalSteps={4}
                    currentStep={currentStep < 4 ? currentStep : 4}
                  />
                  <div
                    className={`${styles.progress_stage} d-flex justify-content-around`}
                  >
                    Company
                  </div>
                </div>
                <div
                  id="scroll"
                  className={`${styles.progress_prece} col-6  position-relative`}
                >
                  {/* spliting arrow  */}
                  <div className={styles.progressBarArrow}>
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M5.5 0H0.5L6 6L0.5 12H5.5L11.5 6L5.5 0Z"
                        fill="white"
                      />
                    </svg>
                  </div>
                  {/* spliting arrow  */}

                  <CustomProgressBar
                    totalSteps={19}
                    currentStep={
                      currentStep > 4 && currentStep < 19
                        ? currentStep
                        : currentStep >= 19
                          ? 19
                          : 0
                    }
                  />
                  <div
                    className={`${styles.progress_stage
                      } d-flex justify-content-around ${currentStep > 4 ? `` : `${styles.progress_div_disabled}`
                      }`}
                  >
                    Role
                  </div>
                </div>
                <div className={`${styles.progress_prece} col-6`}>
                  <CustomProgressBar
                    totalSteps={13}
                    currentStep={currentStep > 18 ? currentStep - 18 : 0}
                  />
                  <div
                    className={` ${styles.progress_stage
                      } d-flex justify-content-around ${currentStep > 18 ? `` : `${styles.progress_div_disabled}`
                      }`}
                  >
                    Salary
                  </div>
                </div>
              </div>
            </>
          )}
          <div className={`${styles.act_stepscontainer}`}>
            {currentStep > 0 && currentStep !== 32 && currentStep !== 31 && (
              <div className="d-flex justify-content-between align-items-center">
                <div className={styles.act_backBtn2} onClick={handlePrevStep}>
                  <BackIcon />
                </div>
                <UserProfile />
              </div>
            )}

            <Step stepNumber={1} currentStep={currentStep}>
              <ScreenWithBarGraph
                data={data[0]}
                chartHeading="Revenue Growth in your industry group"
                setIsVideoSmall={setIsVideoSmall}
                handleChangeQut={handleChangeQut}
                answerType="revenueGrowth"
                alldata={alldata}
                // industryName={industry?.data[0]?.answer[0]}
                industryName={
                  industry?.data?.answer || industry?.data[0]?.answer
                }
              />
            </Step>
            <Step stepNumber={2} currentStep={currentStep}>
              <ScreenWithBarGraph
                data={data[1]}
                chartHeading="Gross Margin % in your industry group"
                setIsVideoSmall={setIsVideoSmall}
                handleChangeQut={handleChangeQut}
                answerType="grossMargin"
                alldata={alldata}
                industryName={
                  industry?.data?.answer || industry?.data[0]?.answer
                }
              />
            </Step>
            <Step stepNumber={3} currentStep={currentStep}>
              {user?.company_type?.toLowerCase() === 'public' ? (
                <ScreenWithBarGraph
                  data={data[2]}
                  chartHeading="EPS Growth rate in your industry group"
                  setIsVideoSmall={setIsVideoSmall}
                  handleChangeQut={handleChangeQut}
                  answerType="epsGrowth"
                  alldata={alldata}
                  industryName={
                    industry?.data?.answer || industry?.data[0]?.answer
                  }
                />
              ) : (
                <ScreenWithBarGraph
                  data={data[data?.length - 1]}
                  chartHeading="Operating Margin in your Industry Group"
                  setIsVideoSmall={setIsVideoSmall}
                  handleChangeQut={handleChangeQut}
                  answerType="ebitda"
                  alldata={alldata}
                  industryName={
                    industry?.data?.answer || industry?.data[0]?.answer
                  }
                />
              )}
            </Step>
            <Step stepNumber={4} currentStep={currentStep}>
              <ScreenWithBarGraph
                data={data[3]}
                chartHeading="TSR Growth rate in your industry group"
                setIsVideoSmall={setIsVideoSmall}
                handleChangeQut={handleChangeQut}
                answerType="tsrGrowth"
                alldata={alldata}
              />
            </Step>
            <Step stepNumber={5} currentStep={currentStep}>
              <ScreenWithBarGraph
                data={data[4]}
                chartHeading="Years of Experience"
                setIsVideoSmall={setIsVideoSmall}
                handleChangeQut={handleChangeQut}
                answerType="yearsExp"
                alldata={alldata}
              />
            </Step>
            <Step stepNumber={6} currentStep={currentStep}>
              <IndustriesInCareer
                data={data[5]}
                setIsVideoSmall={setIsVideoSmall}
                handleChangeQut={handleChangeQut}
                answerType="workedInindustry"
                alldata={alldata}
              />
            </Step>
            {/* temporary change need to remove -1 when enable again */}
            {/* <Step stepNumber={7} currentStep={currentStep}>
              <EmployeesInCompany
                data={data[6]}
                setIsVideoSmall={setIsVideoSmall}
                handleChangeQut={handleChangeQut}
                answerType="employessInCompany"
                alldata={alldata}
              />
            </Step>
            {/* Top achivements */}
            <Step stepNumber={8 - 1} currentStep={currentStep}>
              <TopAcheivements
                data={data[7 - 1]}
                handleChangeQut={handleChangeQut}
                setIsVideoSmall={setIsVideoSmall}
                answerType="topAcheivement"
                alldata={alldata}
              />
            </Step>
            <Step stepNumber={9 - 1} currentStep={currentStep}>
              <ComingSoonScreenSlider
                data={data[8 - 1]}
                handleChangeQut={handleChangeQut}
                answerType="totalvalueofm&adeals"
                alldata={alldata}
              />
            </Step>
            <Step stepNumber={10 - 1} currentStep={currentStep}>
              <ComingSoonScreenSlider
                data={data[9 - 1]}
                handleChangeQut={handleChangeQut}
                answerType="companycurrentdebt"
                alldata={alldata}
              />
            </Step>
            <Step stepNumber={11 - 1} currentStep={currentStep}>
              <ComingSoonScreenSlider
                data={data[10 - 1]}
                handleChangeQut={handleChangeQut}
                answerType="companycurrentequity"
                alldata={alldata}
              />
            </Step>
            <Step stepNumber={12 - 1} currentStep={currentStep}>
              <EverLedAnIpo
                data={data[11 - 1]}
                handleChangeQut={handleChangeQut}
                setIsVideoSmall={setIsVideoSmall}
                answerType="ever_led_ipo"
                alldata={alldata}
              />
            </Step>
            {/* Led an IPO end  */}
            <Step stepNumber={13 - 1} currentStep={currentStep}>
              <ComingSoonScreenSlider
                data={data[12 - 1]}
                handleChangeQut={handleChangeQut}
                answerType="changeintaxrate"
                alldata={alldata}
              />
            </Step>
            <Step stepNumber={14 - 1} currentStep={currentStep}>
              <NetImpact
                data={data[13 - 1]}
                handleChangeQut={handleChangeQut}
                answerType="netImapact"
                alldata={alldata}
              />
            </Step>
            <Step stepNumber={15 - 1} currentStep={currentStep}>
              <ScreenWithBarGraph
                data={data[14 - 1]}
                chartHeading="GM/Employee"
                setIsVideoSmall={setIsVideoSmall}
                handleChangeQut={handleChangeQut}
                answerType="gmEmployee"
                alldata={alldata}
              />
            </Step>
            <Step stepNumber={16 - 1} currentStep={currentStep}>
              <ScreenWithBarGraph
                data={data[15 - 1]}
                chartHeading="Market Cap growth rate in your industry group"
                setIsVideoSmall={setIsVideoSmall}
                handleChangeQut={handleChangeQut}
                answerType="marketGrowthrate"
                alldata={alldata}
              />
            </Step>
            <Step stepNumber={17 - 1} currentStep={currentStep}>
              <ScreenWithBarGraph
                data={data[16 - 1]}
                chartHeading="PE Growth rate in your industry group"
                setIsVideoSmall={setIsVideoSmall}
                handleChangeQut={handleChangeQut}
                answerType="peGrowthrate"
                alldata={alldata}
              />
            </Step>
            {/* <Step stepNumber={18 - 1} currentStep={currentStep}>
              <ScreenWithBarGraph
                data={data[17 - 1]}
                chartHeading="EBITDA in your industry group"
                setIsVideoSmall={setIsVideoSmall}
                handleChangeQut={handleChangeQut}
                answerType="ebitda"
                alldata={alldata}
              />
            </Step> */}
            {/* salary section starts */}
            <Step stepNumber={18 - 1} currentStep={currentStep}>
              {/* <ScreenWithSpeedometer
                data={data[17 - 1]}
                chartHeading="Annual Base Salary"
                handleChangeQut={handleChangeQut}
                answerType="annualbasesalary"
                dollarIcon="$"
                alldata={alldata}
                industryName={
                  industry?.data?.answer || industry?.data[0]?.answer
                }
                revenue={revenue}
              /> */}
              <AnnualSalary
                data={data[17 - 1]}
                chartHeading="Annual Base Salary"
                handleChangeQut={handleChangeQut}
                answerType="annualbasesalary"
                dollarIcon="$"
                alldata={alldata}
                industryName={
                  industry?.data?.answer || industry?.data[0]?.answer
                }
                revenue={revenue}
              />
            </Step>
            <Step stepNumber={19 - 1} currentStep={currentStep}>
              <AnnualSalary
                data={data[18 - 1]}
                chartHeading="Annual cash bonus"
                handleChangeQut={handleChangeQut}
                answerType="targetBonus"
                dollarIcon="$"
                alldata={alldata}
                industryName={
                  industry?.data?.answer || industry?.data[0]?.answer
                }
                revenue={revenue}
              />
            </Step>
            <Step stepNumber={20 - 1} currentStep={currentStep}>
              <ComingSoonWithInput
                data={data[19 - 1]}
                inputFields={annualCashBonus}
                setInputFields={setAnnualCashBonus}
                handleChangeQut={handleChangeQut}
                answerType="annualCashbonus"
                alldata={alldata}
                setPercentShare={setPercentShare}
                percentShare={percentShare}
              />
            </Step>
            <Step stepNumber={21 - 1} currentStep={currentStep}>
              <ComingSoonWithInput
                data={data[20 - 1]}
                inputFields={companyPerformance}
                setInputFields={setCompanyPerformance}
                handleChangeQut={handleChangeQut}
                answerType="companyPerformance"
                alldata={alldata}
                setPercentShare={setPercentShare}
                percentShare={percentShare}
              />
            </Step>
            {/* {user?.company_type?.toLowerCase() === 'private' && ( */}
            <Step stepNumber={22 - 1} currentStep={currentStep}>
              <AnnualSalary
                data={data[21 - 1]}
                chartHeading="Annual Value of Stock Grant"
                handleChangeQut={handleChangeQut}
                answerType="annualvalueofstock"
                alldata={alldata}
                dollarIcon="$"
                industryName={
                  industry?.data?.answer || industry?.data[0]?.answer
                }
                revenue={revenue}
                subheading={
                  user?.company_type?.toLowerCase() === 'private'
                    ? '(For Private companies: Current annual value of your equity)'
                    : '(not Stock Options)'
                }
              />
            </Step>
            {/* )} */}
            <Step stepNumber={23 - 1} currentStep={currentStep}>
              <ComingSoonWithInput
                data={data[22 - 1]}
                inputFields={annualStockGrant}
                setInputFields={setAnnualStockGrant}
                handleChangeQut={handleChangeQut}
                answerType="annualStockGrant"
                alldata={alldata}
                setPercentShare={setPercentShare}
                percentShare={percentShare}
              />
            </Step>
            <Step stepNumber={24 - 1} currentStep={currentStep}>
              <ComingSoonScreenSlider
                data={data[23 - 1]}
                handleChangeQut={handleChangeQut}
                answerType="performanceperiod"
                alldata={alldata}
              />
            </Step>
            <Step stepNumber={25 - 1} currentStep={currentStep}>
              <ComingSoonWithInput
                data={data[24 - 1]}
                inputFields={performanceBasedStock}
                setInputFields={setPerformanceBasedStock}
                handleChangeQut={handleChangeQut}
                answerType="performanceBasedStock"
                alldata={alldata}
                setPercentShare={setPercentShare}
                percentShare={percentShare}
              />
            </Step>
            {/* here  */}
            <Step stepNumber={26 - 1} currentStep={currentStep}>
              <ComingSoonScreenSliderTabs
                data={data[25 - 1]}
                handleChangeQut={handleChangeQut}
                answerType="valueofstockoptions"
                alldata={alldata}
              />
            </Step>
            <Step stepNumber={27 - 1} currentStep={currentStep}>
              <ComingSoonScreenSlider
                data={data[26 - 1]}
                handleChangeQut={handleChangeQut}
                answerType="grantpriceoflatest"
                alldata={alldata}
              />
            </Step>
            <Step stepNumber={28 - 1} currentStep={currentStep}>
              <ComingSoonScreenSlider
                data={data[27 - 1]}
                handleChangeQut={handleChangeQut}
                answerType="blackscholesvalue"
                alldata={alldata}
              />
            </Step>
            <Step stepNumber={29 - 1} currentStep={currentStep}>
              <ComingSoonScreenSlider
                data={data[28 - 1]}
                handleChangeQut={handleChangeQut}
                answerType="vestingperiod"
                alldata={alldata}
              />
            </Step>
            <Step stepNumber={30 - 1} currentStep={currentStep}>
              <CapturedValues
                setIsVideoSmall={setIsVideoSmall}
                alldata={alldata}
              />
            </Step>
            <Step stepNumber={31 - 1} currentStep={currentStep}>
              <SuccessMsgPage setIsVideoSmall={setIsVideoSmall} />
            </Step>
          </div>

          {showError && (
            <div style={{ color: 'red', marginTop: '1rem' }}>
              <div>{showError}</div>
            </div>
          )}
          <div className={styles.act_stepsFooter}>
            <div className="d-flex gap-3 gap-md-4">
              {currentStep != 30 - 1 && currentStep != 31 - 1 && (
                <button
                  className={`${styles.act_stepNext} act-btn act-btn-primary fs-16`}
                  onClick={handleNextStep}
                  style={{ pointerEvents: loading ? 'none' : 'unset' }}
                >
                  {currentStep !== 31 - 1 && currentStep != 30 - 1
                    ? `${loading ? 'Loading...' : 'Continue'}`
                    : currentStep === 30 - 1
                      ? `${loading ? 'Loading...' : 'Yes,Correct'}`
                      : 'Go to Dashboard'}
                </button>
              )}
              {currentStep === 30 - 1 && (
                <div className="d-flex">
                  <button
                    className={`${styles.act_stepNext} act-btn act-btn-primary fs-16 `}
                    style={{ pointerEvents: loading ? 'none' : 'unset' }}
                    onClick={handleNextStep}
                  >
                    Yes Correct
                  </button>
                  <button
                    className="act-btn act-border act-border-pri-info ms-3"
                    onClick={handlePrevStep}
                  >
                    No Edit Information
                  </button>
                </div>
              )}
              {currentStep === 31 - 1 && (
                <div className={styles['act-getdashboard']}>
                  <button
                    className={`${styles.act_stepNext} act-btn act-btn-primary fs-16`}
                    onClick={gotoDashboard}
                    style={{ pointerEvents: loading ? 'none' : 'unset' }}
                  >
                    Go to Dashboard
                  </button>
                </div>
              )}
              {skippablePages.includes(currentStep) && (
                <button
                  className={`${styles['act-btnskip']} act-btn act-border act-border-pri-info`}
                  onClick={handleSkipStep}
                >
                  Skip if it does not apply{' '}
                </button>
              )}
            </div>
            {currentStep < 30 - 1 && (
              <p className="fs-18">
                Not sure how Actualized works?{' '}
                <Link
                  className="act-link act-link--pri text-capitalize"
                  href={'/contact'}
                >
                  Explore here
                </Link>
              </p>
            )}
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

export default RightSideContent
