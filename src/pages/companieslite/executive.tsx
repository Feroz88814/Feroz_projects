import React, { useState, useEffect } from 'react'
// import DashboardLayout from '../../Companydashboard'
import HeadingComponent from '../../Companydashboard/Common/Title'
import styles from '../../Companydashboard/dashboard/dashboard.module.scss'
import ProgressBar from '../../Companydashboard/Common/ProgressBar'
import { useRouter } from 'next/router'
import BackIcon from '../../Components/Common/BackIcon'
import TermsModal from '../../Companydashboard/Common/Termsmodal'
import SpecificTermsImage from '../../../public/images/dashboard/terms_img.png'
import USAMapChart from '../../Components/Common/MapChart'
import dynamic from 'next/dynamic'

interface OnboardingOption {
  id: any
  value: string
  label: string
}

const onboardingOptions: OnboardingOption[] = [
  { id: 1, value: 'CSuiteLeader', label: 'C-Suite Leaders' },
  { id: 2, value: 'CLevelSuccessor', label: 'C-Level Successor' },
]
const DashboardLayout = dynamic(
  () => {
    return import('../../Companydashboard')
  },
  { ssr: false },
)
const Executive = () => {
  const router = useRouter()
  const [selectedOption, setSelectedOption] = useState<string | null>('')
  const [showTermsModal, setShowTermsModal] = useState(false) // State for managing modal visibility

  const handleOptionClick = (option: string) => {
    setSelectedOption(option)
    router.push(
      {
        pathname: `/companieslite/executives/${option}`,
      },
      `/companieslite/executives/${option}`,
    )
  }

  const handlePrevStep = () => {
    router.push('/companieslite/dashboard')
  }

  const stepLabels = ['Role', 'Target Companies', 'Role Information']

  useEffect(() => {
    const isModalQueryParamPresent = router.query.modal === 'true'
    if (
      router.pathname === '/companieslite/executive' &&
      isModalQueryParamPresent
    ) {
      setShowTermsModal(true)
    }
  }, [router.pathname, router.query])

  const handleRadioChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedOption(event.target.value)
  }

  const specificContent = (
    <ol className={`${styles['custom-list']} fw-medium`}>
      <li className="mb-3">
        You agree to pay a fee of $60,000.00, when you offer the CFO job, within
        one year of starting this search, to any leader on the Actualized
        candidate list.
      </li>
      <li className="mb-3">
        If a leader, after accepting your offer, does not join, or leaves within
        six months, you can start another search, free of charge, for the same
        role.
      </li>
      <li className="mb-3">
        You agree not to share any information about candidates with any other
        organization at any time.
      </li>
      <li>For best results, search exclusively on Actualized.</li>
    </ol>
  )

  return (
    <div>
      <DashboardLayout>
        {/* main head */}
        <div className={styles['act-dashboard-head']} onClick={handlePrevStep}>
          <div className={styles.act_backBtn}>
            <BackIcon />
          </div>
          <div className={styles['act-dashboard-content']}>
            <HeadingComponent
              title="Acquire New C-Level Executive"
              subTitle=" Let Actualized know your hiring preferences. We'll connect you with candidates that meet your criteria."
            />
          </div>
        </div>

        <div
          className={`${styles['squareBoxesContainer']} d-flex justify-content-around gap-3 p-4`}
        >
          <div className={`${styles['squareBox']}  border`}>
            <ProgressBar
              currentStep={1}
              stepLabels={stepLabels}
              textAlign={true}
            />
            <div className={`${styles.act_radiogroup} `}>
              {onboardingOptions.map((option) => (
                <label
                  className={`${styles.act_selectionlabel} act-radiolabel ${
                    selectedOption === option.value
                      ? 'act-selectionlabel-checked'
                      : ''
                  }`}
                  key={option.value}
                >
                  <input
                    type="radio"
                    name="onboardingOption"
                    id={option.id}
                    value={option.value}
                    defaultChecked={selectedOption === option.value}
                    checked={selectedOption === option.value}
                    onChange={() => handleOptionClick(option.value)}
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </div>
          <div className={`${styles['squareBox']} w-100 border`}>
            <div className={styles.act_company_map}>
              <USAMapChart />
            </div>
          </div>
        </div>
        {showTermsModal && (
          <TermsModal
            show={showTermsModal}
            headingContent={SpecificTermsImage}
            content={specificContent}
            buttonText="Accept & Start Search"
            onClose={() => setShowTermsModal(false)}
            showCloseSearchButton={false}
            handleRadioChange={handleRadioChange}
          />
        )}
      </DashboardLayout>
    </div>
  )
}

export default Executive
