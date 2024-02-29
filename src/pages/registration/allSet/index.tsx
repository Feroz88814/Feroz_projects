import React from 'react'
import Leftvideo from '../../../Onboarding/Common/leftVideo'
import styles from '../../../Onboarding/Common/Onboarding.module.scss'
import StepComponent from '../../../Onboarding/Common/StepComponent'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useRemoveBodyBorder } from '../../../Components/Common/Methods'

const AllSet = () => {
  const router = useRouter()
  const userType = router?.query?.userType

  useRemoveBodyBorder()
  
  React.useEffect(() => {
    if (!userType) router.push('/onboarding')
  }, [userType, router])

  const handleSubmit = () => {
    router.push(`/onboarding/${userType}/info`)
  }
  return (
    <div className={`${styles.act_gridsplit}`}>
      <Leftvideo />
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
            <Link className="act-link act-link--pri text-capitalize" href={'/'}>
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
