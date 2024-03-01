// ProgressBar.tsx
import React from 'react'
import styles from '../../../Companydashboard/Common/ProgressBar/Progress.module.scss'

interface ProgressBarProps {
  currentStep: number
  stepLabels: string[]
}

const getLinearGradient = (step: number, currentStep: number): string => {
  switch (step) {
    case 1:
      return 'linear-gradient(90deg, #3A7DFF 0%, #093386 199.47%)'
    case 2:
      return currentStep >= step
        ? 'linear-gradient(90deg, #3A7DFF -98.68%, #093386 100.02%)'
        : ''
    case 3:
      return currentStep >= step
        ? 'linear-gradient(90deg, #3A7DFF -98.68%, #093386 100.02%)'
        : ''
    default:
      return ''
  }
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  currentStep,
  stepLabels,
}) => {
  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <div className={`${styles.arrowSteps} d-flex`}>
          {stepLabels.map((label, index) => (
            <div
              key={index}
              className={`${styles.step} ${
                currentStep >= index + 1 ? styles.current : ''
              }`}
              style={{ background: getLinearGradient(index + 1, currentStep) }}
            >
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProgressBar
