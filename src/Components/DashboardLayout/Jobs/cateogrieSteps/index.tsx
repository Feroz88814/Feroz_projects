// pages/onboarding/ceo/ProgressBar.tsx
import React from 'react'
import styles from './steps.module.scss'

interface ProgressBarProps {
  totalSteps: number
  currentStep: number
  categorySteps: number
}

const CateogrieSteps: React.FC<ProgressBarProps> = ({
  totalSteps,
  currentStep,
  categorySteps,
}) => {
  // Array of list items
  const listItems = [
    'Requested',
    'Outreach Accepted',
    'In Process',
    'In Process',
    'Offer Accepted',
  ]

  return (
    <div>
      <div className={styles.progressContainer1}>
        {[...Array(totalSteps)].map((_, index) => (
          <div
            key={index}
            className={`${styles.progressBar1} ${
              index < currentStep ? styles.progressBarFilled : ''
            }`}
            style={{
              width: `${100 / (totalSteps * categorySteps)}%`,
              borderRadius:
                index === 0
                  ? '0px 0px 0px 0px'
                  : index === totalSteps - 1
                    ? '0px 16px 16px 0px'
                    : '0',
            }}
          ></div>
        ))}
      </div>
      {/* Map over list items */}
      <ul className={`${styles['act-progresscardText']} my-3`}>
        {listItems.map((item, index) => (
          <li
            key={index}
            className={index < currentStep ? styles.active : ''}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default CateogrieSteps
