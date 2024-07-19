// pages/onboarding/role/[role].tsx
import React, { useState } from 'react'
import ThanksImage from '../../../../public/images/Companies/thanks.gif'
// import DashboardLayout from '../../../Companydashboard'
import { useRouter } from 'next/router'
import BackIcon from '../../../Components/Common/BackIcon'
import HeadingComponent from '../../../Companydashboard/Common/Title'
import styles from '../../../Companydashboard/dashboard/dashboard.module.scss'
import Link from 'next/link'
import Image from 'next/image'
import dynamic from 'next/dynamic'
import { Gatekeeper } from '../../../Components/Common/GateKeeper'

const DashboardLayout = dynamic(
  () => {
    return import('../../../Companydashboard')
  },
  { ssr: false },
)

const CompleteSearch = () => {
  const router = useRouter()

  const [currentStep, setCurrentStep] = useState(1)

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    } else {
      router.push('/companieslite/currentsearch')
    }
  }
  return (
    <Gatekeeper>
      <DashboardLayout>
        <div className={styles['act-dashboard-head']}>
          <div className={styles.act_backBtn} onClick={handlePrevStep}>
            <BackIcon />
          </div>
          <div className={styles['act-dashboard-content']}>
            <HeadingComponent title="Complete Search" />
          </div>
        </div>
        <div
          className="container d-flex justify-content-end flex-column"
          style={{ height: '65vh' }}
        >
          <div className={`text-center `}>
            <Image
              src={ThanksImage}
              alt="Description of the image"
              width={200}
              height={200}
            />
            <h4 className="fs-20 fw-semibold text-body-secondary">
              Thank you for your feedback!
            </h4>
            <p>Your search has been closed</p>
          </div>
          <div className="d-flex justify-content-center gap-4 m-4">
            <Link
              className="act-btn act-border-pri-info"
              href="/companieslite/currentsearch"
            >
              <span>View Current Searches</span>
            </Link>
            <Link
              className="act-btn act-border-pri-info"
              href="/companieslite/executive?modal=true"
            >
              <span>Start New Search</span>
            </Link>
          </div>
        </div>
      </DashboardLayout>
    </Gatekeeper>
  )
}

export default CompleteSearch
