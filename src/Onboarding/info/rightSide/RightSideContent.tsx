import { useRouter } from 'next/router'
import React from 'react'
import styles from '../../Common/Onboarding.module.scss'
import ProgressBar from '../../Common/ProgressBar'
import Step from '../../Common/StepComponent/step'
import Link from 'next/link'
import ScreenWithBarGraph from '../ScreenWithBarGraph'
import axios from 'axios'
import { base_url } from '../../../pages/api/base'
import IndustriesInCareer from '../IndustriesInCareer'
import EmployeesInCompany from '../EmployeesInCompany'
import TopAcheivements from '../TopAcheivements'
import ComingSoonScreenSlider from '../ComingSoonScreenWithRange'
import EverLedAnIpo from '../EverLedAnIpo'
import NetImpact from '../NetImpact'
import ScreenWithSpeedometer from '../../Ceo/Steps/Step4'

const RightSideContent = ({ setIsVideoSmall }: any) => {
  const router = useRouter()
  const totalSteps = 25
  const [currentStep, setCurrentStep] = React.useState(1)

  const handleNextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    } else {
      router.back()
    }
  }

  const [data, setData] = React.useState<any[]>([])

  React.useEffect(() => {
    axios
      .post(base_url + '/csute-onboarding-eighty', {
        csutes: ['ceo'],
      })
      .then((res) => setData(res.data.data))
      .catch((err) => console.log(err.message))
  }, [])

  console.log('raj', data[27])
  return (
    <div
      className={`${styles.act_onboardContent}
       ${styles.act_onboardContent__steps} position-relative`}
    >
      <ProgressBar totalSteps={totalSteps} currentStep={currentStep} />

      <ul
        className={`d-flex justify-content-around
       ${styles.stepper_label}`}
      >
        <li className={styles.active}>Company</li>
        <li className={currentStep > 4 ? styles.active : ''}>CFO Role</li>
        <li className={currentStep > 17 ? styles.active : ''}>Salary</li>
      </ul>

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
          <ScreenWithBarGraph
            data={data[0]}
            chartHeading="Revenue Growth in your industry group"
            setIsVideoSmall={setIsVideoSmall}
          />
        </Step>
        <Step stepNumber={2} currentStep={currentStep}>
          <ScreenWithBarGraph
            data={data[1]}
            chartHeading="Gross Margin % in your industry group"
            setIsVideoSmall={setIsVideoSmall}
          />
        </Step>
        <Step stepNumber={3} currentStep={currentStep}>
          <ScreenWithBarGraph
            data={data[2]}
            chartHeading="EPS Growth rate in your industry group"
            setIsVideoSmall={setIsVideoSmall}
          />
        </Step>
        <Step stepNumber={4} currentStep={currentStep}>
          <ScreenWithBarGraph
            data={data[3]}
            chartHeading="TSR Growth rate in your industry group"
            setIsVideoSmall={setIsVideoSmall}
          />
        </Step>
        <Step stepNumber={5} currentStep={currentStep}>
          <ScreenWithBarGraph
            data={data[4]}
            chartHeading="Years of Experience"
            setIsVideoSmall={setIsVideoSmall}
          />
        </Step>
        <Step stepNumber={6} currentStep={currentStep}>
          <IndustriesInCareer
            data={data[5]}
            setIsVideoSmall={setIsVideoSmall}
          />
        </Step>
        <Step stepNumber={7} currentStep={currentStep}>
          <EmployeesInCompany
            data={data[6]}
            setIsVideoSmall={setIsVideoSmall}
          />
        </Step>
        <Step stepNumber={8} currentStep={currentStep}>
          <TopAcheivements data={data[7]} />
        </Step>
        <Step stepNumber={9} currentStep={currentStep}>
          <ComingSoonScreenSlider data={data[8]} />
        </Step>
        <Step stepNumber={10} currentStep={currentStep}>
          <ComingSoonScreenSlider data={data[9]} />
        </Step>
        <Step stepNumber={11} currentStep={currentStep}>
          <ComingSoonScreenSlider data={data[10]} />
        </Step>
        <Step stepNumber={12} currentStep={currentStep}>
          <EverLedAnIpo data={data[11]} />
        </Step>
        <Step stepNumber={13} currentStep={currentStep}>
          <ComingSoonScreenSlider data={data[12]} />
        </Step>
        <Step stepNumber={14} currentStep={currentStep}>
          <NetImpact data={data[13]} />
        </Step>
        <Step stepNumber={15} currentStep={currentStep}>
          <ScreenWithBarGraph
            data={data[14]}
            chartHeading="GM/Employee"
            setIsVideoSmall={setIsVideoSmall}
          />
        </Step>
        <Step stepNumber={16} currentStep={currentStep}>
          <ScreenWithBarGraph
            data={data[15]}
            chartHeading="Market Cap growth rate in your industry group"
            setIsVideoSmall={setIsVideoSmall}
          />
        </Step>
        <Step stepNumber={17} currentStep={currentStep}>
          <ScreenWithBarGraph
            data={data[16]}
            chartHeading="PE Growth rate in your industry group"
            setIsVideoSmall={setIsVideoSmall}
          />
        </Step>
        {/* salary section starts */}
        <Step stepNumber={18} currentStep={currentStep}>
          <ScreenWithSpeedometer data={data[17]} />
        </Step>
        <Step stepNumber={19} currentStep={currentStep}>
          <ScreenWithBarGraph
            data={data[18]}
            chartHeading="Target Bonus %"
            setIsVideoSmall={setIsVideoSmall}
          />
        </Step>
        {/* need to add 2 more screens */}
        <Step stepNumber={22 - 2} currentStep={currentStep}>
          <ScreenWithSpeedometer data={data[20]} />
        </Step>
      </div>
      {/* 1 screen should be added */}
      <Step stepNumber={24-3} currentStep={currentStep}>
        <ComingSoonScreenSlider data={data[22]} />
      </Step>
      {/* 1 screen should be added */}
      <Step stepNumber={26-4} currentStep={currentStep}>
        <ComingSoonScreenSlider data={data[24]} />
      </Step>
      <Step stepNumber={27-4} currentStep={currentStep}>
        <ComingSoonScreenSlider data={data[25]} />
      </Step>
      <Step stepNumber={28-4} currentStep={currentStep}>
        <ComingSoonScreenSlider data={data[26]} />
      </Step>
      <div className={styles.act_stepsFooter}>
        <button
          className={`${styles.act_stepNext} act-btn act-btn-primary fs-16`}
          onClick={handleNextStep}
        >
          Continue
        </button>
        <p className="fs-18">
          Not sure how Actualized works?{' '}
          <Link className="act-link act-link--pri text-capitalize" href={'/'}>
            Explore here
          </Link>
        </p>
      </div>
    </div>
  )
}

export default RightSideContent
