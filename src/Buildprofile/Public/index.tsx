import React, { useState } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import ProgressBar from '../../Onboarding/Common/ProgressBar'
import Step from '../../Onboarding/Common/StepComponent'
import Commonpage from '../../Buildprofile/commonpages/common1'
import Commonpage2 from '../../Buildprofile/commonpages/common2'
import Commonpage3 from '../../Buildprofile/commonpages/common3'
import Step1 from '../../Buildprofile/Steps/step1'
import Step2 from '../../Buildprofile/Steps/step2'
import Step3 from '../../Buildprofile/Steps/step3'
import Step4 from '../../Buildprofile/Steps/step4'
import Step5 from '../../Buildprofile/Steps/step5'
import Step6 from '../../Buildprofile/Steps/step6'
import Step7 from '../../Buildprofile/Steps/step7'
import ThanksPage from '../../Buildprofile/Steps/thankspage'
import { VideoTypeProps } from '../../Components/Common/commonTypes'
import Datafetch from '../../Buildprofile/DataFetching'
import Image from 'next/image'
import ThanksImage from '../../../public/images/Companies/thanks.png'
import Registration from '../commonpages/registration'
import VerifyOTP from '../commonpages/verifyotp'
import VerifyEmail from '../commonpages/verifyemail'
import AllSet from '../../Buildprofile/commonpages/allset'
const PublicPage = () => {
  const router = useRouter()
  const totalSteps = 15 // Update this based on the total number of steps
  const [currentStep, setCurrentStep] = useState(1)

  const handleNextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    } else {
      // If on the last step, navigate to the registration page
      router.push('/registration')
    }
  }

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    } else {
      router.push('/buildprofile')
    }
  }
  const { data } = Datafetch('public')

  return (
    <div
      className={`${styles.act_onboardContent} ${styles.act_onboardContent__steps} position-relative`}
    >
      {/* Steps container */}
      {currentStep > 7 && (
        <ProgressBar
          totalSteps={totalSteps - 7}
          currentStep={Math.min(Math.max(currentStep - 7, 1), 9)}
        />
      )}

      {/* steps */}
      <div className={`${styles.act_stepscontainer}`}>
        {currentStep !== 15 && currentStep !== 7 ? (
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
        ) : currentStep === 15 ? (
          <Image
            src={ThanksImage} // Specify the path to your image
            alt="Description of the image"
            width={200} // Set the width of the image
            height={200} // Set the height of the image
          />
        ) : (
          ''
        )}
        {currentStep === 1 && <Commonpage data={data[2]} />}
        {currentStep === 2 && <Commonpage2 data={data[1]} />}
        {currentStep === 3 && <Commonpage3 data={data[0]} />}
        {currentStep === 4 && <Registration />}
        {currentStep === 5 && <VerifyOTP />}
        {currentStep === 6 && <VerifyEmail />}
        {currentStep === 7 && <AllSet />}
        {currentStep === 8 && <Step1 />}
        {currentStep === 9 && <Step2 />}
        {currentStep === 10 && <Step3 />}
        {currentStep === 11 && <Step4 />}
        {currentStep === 12 && <Step5 />}
        {currentStep === 13 && <Step6 />}
        {currentStep === 14 && <Step7 />}
        {currentStep === 15 && <ThanksPage />}
      </div>
      <div className={styles.act_stepsFooter}>
        {currentStep === 15 ? (
          <button
            className={`${styles.act_stepNext} act-btn act-btn-primary fs-16`}
            //onClick={handleNextStep}
            // disabled={currentStep === totalSteps}
          >
            Go to Portfolio
          </button>
        ) : (
          <button
            className={`${styles.act_stepNext} act-btn act-btn-primary fs-16`}
            onClick={handleNextStep}
            // disabled={currentStep === totalSteps}
          >
            Continue
          </button>
        )}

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

export default PublicPage
