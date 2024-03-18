// pages/onboarding/ceo/ProgressBar.tsx
import React from 'react'
import styles from './Progress.module.scss'

interface ProgressBarProps {
  totalSteps: number
  currentStep: number
}

const CustomProgressBar: React.FC<ProgressBarProps> = ({
  totalSteps,
  currentStep,
}) => {
  const progressPercentage = (currentStep / totalSteps) * 100

  return (
    <div className={styles.progressContainer1}>
      <div
        className={styles.progressBar1}
        style={{ width: `${progressPercentage}%` }}
      ></div>
    </div>
  )
}

export default CustomProgressBar
