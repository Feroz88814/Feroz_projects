import React, { useEffect } from 'react'
import Leftvideo from '../../../Onboarding/Common/leftVideo'
import styles from '../../../Onboarding/Common/Onboarding.module.scss'
import StepComponent from '../../../Onboarding/Common/StepComponent'
import Link from 'next/link'
import Image from 'next/image'
import Brandlogo from '../../../../public/images/svg/mobile-logo.svg'
//import { useRouter } from 'next/router'
import { useRemoveBodyBorder } from '../../../Components/Common/Methods'
import { getUserType } from '../../api/onboarding'

const AllSet = () => {
  //const router = useRouter()
  useRemoveBodyBorder()
  const handleSubmit = () => {
    const user = getUserType('user')
    const userType = user !== 'CEO' ? user?.match(/\((.*?)\)/)?.[1] : 'CEO'

    const formUrl =
      '/onboarding/' + userType + '/revenue-growth-over-the-past-three-years'
    if (userType) {
      //router.push('/myaccount')
      window.location.href = formUrl
      //router.push(formUrl)
    } else {
      window.location.href = '/login'
    }
  }
  useEffect(() => {
    const user = getUserType('user')
    const userType = user !== 'CEO' ? user?.match(/\((.*?)\)/)?.[1] : 'CEO'
    if (!userType) {
      window.location.href = '/login'
    }
  }, [])
  return (
    <div className={`${styles.act_gridsplit}`}>
      <Leftvideo />

      {/* only mobile */}
      <div className={`${styles.act_mobileLogo} act-mob-logabs`}>
        <Image src={Brandlogo} alt="brand logo" />
      </div>
      <div
        className={`${styles.act_onboardContent} onboardContentbetween h-100`}
      >
        <div className="act-content-grid">
          <StepComponent
            heading="All set!"
            description="The next section is about,"
          />
          <ul className="act-blocklist">
            <li className="act-blocklist__item act-textgradient--slide fw-semibold">
              Your Company
            </li>
            <li className="act-blocklist__item act-textgradient--slide fw-semibold">
              Your Role
            </li>
            <li className="act-blocklist__item act-textgradient--slide fw-semibold">
              Your Salary
            </li>
          </ul>
        </div>

        {/* Footer content */}
        <div className={`${styles.act_stepsFooter} justify-content-end`}>
          <button
            className={`${styles.act_stepNext} act-btn act-btn-primary fs-16 mt-0`}
            onClick={handleSubmit}
          >
            Continue
          </button>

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
    </div>
  )
}

export default AllSet
