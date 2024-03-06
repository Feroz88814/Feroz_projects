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
      return 'linear-gradient(90deg, #3A7DFF 0%, #093386 100.02%)'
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
          {[1, 2, 3].map((step, index) => (
            <div
              key={index}
              className={`${styles.step} ${
                currentStep >= step ? styles.current : styles.step
              }`}
              style={{ background: getLinearGradient(step, currentStep) }}
            ></div>
          ))}
        </div>
      </div>
      <div className="d-flex justify-content-around mt-2">
        {stepLabels.map((label, index) => (
          <div
            key={index}
            className={`${styles.label} ${
              index === 1 ? styles.centerLabel : ''
            } ${currentStep >= index + 1 ? styles.activeLabel : ''}`}
          >
            <p>{label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProgressBar
