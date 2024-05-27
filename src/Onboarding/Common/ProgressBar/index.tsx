// pages/onboarding/ceo/ProgressBar.tsx
import React from 'react'
import styles from './Progress.module.scss'

interface ProgressBarProps {
  totalSteps: number
  currentStep: number
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  totalSteps,
  currentStep,
}) => {
  const progressPercentage = (currentStep / totalSteps) * 100

  return (
    <div id="scroll" className={styles.progressContainer}>
      <div
        className={styles.progressBar}
        style={{ width: `${progressPercentage}%` }}
      ></div>
    </div>
  )
}

export default ProgressBar
