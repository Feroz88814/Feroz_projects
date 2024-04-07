import React, { useEffect } from 'react'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import Leftvideo from '../../Onboarding/Common/leftVideo'
import Link from 'next/link'
import Image from 'next/image'
import Brandlogo from '../../../public/images/svg/mobile-logo.svg'
const BuildCompany = () => {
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
    <div className={styles.act_gridsplit}>
      <Leftvideo />
      <div className={`${styles.act_onboardContent} onboardContentbetween`}>
        <div>
          <>
            <div>
              <div className={styles.act_mobileLogo}>
                <Image src={Brandlogo} alt="brand logo" />
              </div>
              <h1
                className={`${styles.build_heading}  fs-26 fw-semibold act-textgradient--slide d-inline-block `}
              >
                Build your company’s profile <br /> to start acquiring talent
              </h1>
            </div>
          </>
        </div>

        {/* Footer content */}

        <div className={`${styles.act_stepsFooter} justify-content-end`}>
          <Link href="/buildprofile">
            <button
              type="submit"
              className={`${styles.act_stepNext} act-btn act-btn-primary fs-16 mt-0`}
            >
              Build Company Profile
            </button>{' '}
          </Link>
          <p className="fs-18">
            Are you a registered user?{' '}
            <Link
              className="act-link act-link--pri text-capitalize"
              href={'/companies/login'}
            >
              {' '}
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default BuildCompany
