import React from 'react'
import styles from '../../Feedback/Common/Feedback.module.scss'
import Leftvideo from '../../Onboarding/Common/leftVideo'
import Link from 'next/link'
import { useRemoveBodyBorder } from '../../Components/Common/Methods'
import { useRouter } from 'next/router'
import Image from 'next/image'
import Brandlogo from '../../../public/images/svg/mobile-logo.svg'
import Head from 'next/head'

interface FeedbackPage {
  id: number
  value: string
  label: string
  className?: string
}

const feedbackOptions: FeedbackPage[] = [
  {
    id: 1,
    value: 'Guest',
    label: 'Continue As Guest',
    className: styles['act-btn-primary'],
  },
  {
    id: 2,
    value: 'Existing',
    label: 'Existing User Login',
    className: styles['act-btn-outline'],
  },
]

const Feedback = () => {
  const router = useRouter()
  useRemoveBodyBorder()

  const navigateToSelection = (option: string) => {
    if (option === 'Guest') {
      router.push('/feedback/Guest')
    } else if (option === 'Existing') {
      router.push('/feedback/Existing')
    }
  }

  return (
    <div className={styles.act_gridsplit}>
      <Head>
        <title>Actualized | Let’s get started</title>
      </Head>
      <Leftvideo />
      <div
        className={`${styles.act_onboardContent} ${styles.act_onboardContent__steps}`}
      >
        <div>
          <div className={styles.act_mobileLogo}>
            <Image src={Brandlogo} alt="brand logo" />
          </div>
          <h5
            className={`${styles.build_heading} fs-26 fw-semibold act-textgradient--slide d-inline-block`}
          >
            Alex Turner has invited you to share feedback.
          </h5>
          <p className="text-gray-600 mb-6 mt-3 fw-semibold">
            Alex is building their Peers Insight Chart on Actualized and would
            love <br /> your input. It only takes 2 quick steps to share your
            perspective on <br /> Alex’s top skills.
          </p>
        </div>

        {/* Footer buttons */}
        <div className={`${styles.act_userlabel} mt-auto`}>
          {feedbackOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              className={`${styles.act_stepNext} act-btn ${option.className}`}
              onClick={() => navigateToSelection(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>

        {/* Footer link */}
        <div className={styles.act_stepsFooter}>
          <p className="fs-18 mt-3">
            Not sure how Actualized works?{' '}
            <Link
              className="act-link act-link--pri text-capitalize"
              href="/contact"
            >
              Explore here
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Feedback
