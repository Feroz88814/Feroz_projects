import React, { useEffect, useState } from 'react'
import styles from '../../../Onboarding/Common/Onboarding.module.scss'
// import { useRouter } from 'next/router'
// import Image from 'next/image'
import Leftvideo from '../../../Onboarding/Common/leftVideo'
import StepComponent from '../../../Onboarding/Common/StepComponent'
import Link from 'next/link'
// import { ErrorMessage, Field, Form, Formik } from 'formik'

const CreateAccount = () => {
  useEffect(() => {
    const body = document.body
    if (body) {
      body.classList.add('removeframeborder')
      return () => {
        body.classList.remove('removeframeborder')
      }
    }
  }, [])
  return (
    <div className={`${styles.act_gridsplit} act-createpassword`}>
      <Leftvideo />
      <div>
        <div
          className={`${styles.act_onboardContent} onboardContentbetween h-100`}
        >
          <StepComponent
            heading="Lets create your account"
            description="Share your name and the name of your company"
          />
           {/* Footer content */}
           <div
                  className={`${styles.act_stepsFooter} justify-content-end`}>
                  <button
                    type="submit"
                    className={`${styles.act_stepNext} act-btn act-btn-primary fs-16 mt-0`}
                  >
                    Continue
                  </button>
                  <p className="fs-18">
                    Not sure how Actualized works?{' '}
                    <Link
                      className="act-link act-link--pri text-capitalize"
                      href={'/'}
                    >
                      {' '}
                      Explore here
                    </Link>
                  </p>
                </div>
        </div>
      </div>
    </div>
  )
}

export default CreateAccount
