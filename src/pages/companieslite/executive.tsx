import React, { useState, useEffect } from 'react'
import DashboardLayout from '../../Companydashboard'
import HeadingComponent from '../../Companydashboard/Common/Title'
import styles from '../../Companydashboard/dashboard/dashboard.module.scss'
import ProgressBar from '../../Companydashboard/Common/ProgressBar'
// import Image from 'next/image'
// import companyMap from '../../../public/images/dashboard/company_map.png'
import { useRouter } from 'next/router'
import BackIcon from '../../Components/Common/BackIcon'
import TermsModal from '../../Companydashboard/dashboard/Termsmodal'
// import { useModal } from '../../pages/companieslite/Modalcontext'
import USAMapChart from '../../Components/Common/MapChart'
interface OnboardingOption {
  id: any
  value: string
  label: string
}

const onboardingOptions: OnboardingOption[] = [
  { id: 1, value: 'CSuiteLeader', label: 'C-Suite Leaders' },
  { id: 2, value: 'CLevelSuccessor', label: 'C-Level Successor' },
]

const Executive = () => {
  const router = useRouter()
  const [selectedOption, setSelectedOption] = useState<string | null>('')
  const [isModalOpen, setModalOpen] = useState(false)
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
  // const [currentStep, setCurrentStep] = useState(1)

  const stepLabels = ['Role', 'Target Companies', 'Role Information']
  useEffect(() => {
    // Check if the route is '/executive' and if the modal query parameter is present
    const isModalQueryParamPresent = router.query.modal === 'true'

    if (
      router.pathname === '/companieslite/executive' &&
      isModalQueryParamPresent
    ) {
      setModalOpen(true)
    }
  }, [router.pathname, router.query])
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
              subTitle=" Let Actualized know your hiring preferences. We'll connect
              you with candidates that meet your criteria."
            />
          </div>
        </div>

        <div
          className={`${styles['squareBoxesContainer']} d-flex justify-content-around gap-3 p-4`}
        >
          <div className={`${styles['squareBox']}  border`}>
            <ProgressBar currentStep={1} stepLabels={stepLabels} />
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
        {isModalOpen && <TermsModal onClose={() => setModalOpen(false)} />}
      </DashboardLayout>
    </div>
  )
}

export default Executive
