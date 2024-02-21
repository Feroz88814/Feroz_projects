// pages/onboarding/ceo/ProgressBar.tsx
import React from 'react'
import styles from '../../../Companydashboard/Common/ProgressBar/Progress.module.scss'

interface ProgressBarProps {
  currentStep: number
}

const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep }) => {
  return (
    <div>
      <div className={`${styles['progress-bar']} d-flex`}>
        <div className={`${styles.step} ${styles.active}`}></div>
        <div
          className={`${styles.step} ${
            currentStep === 2 || currentStep === 3 ? styles.active : ''
          }`}
        ></div>
        <div
          className={`${styles.step} ${currentStep === 3 ? styles.active : ''}`}
        >
          {' '}
        </div>
      </div>

      <div className={styles.heading}>
        <p style={{ color: 'rgba(78, 78, 84, 1)' }}>Role</p>
        <p
          style={{
            color:
              currentStep === 2 || currentStep === 3
                ? 'rgba(78, 78, 84, 1)'
                : 'rgba(188, 188, 190, 1)',
          }}
        >
          Target Companies
        </p>
        <p
          style={{
            color:
              currentStep === 3
                ? 'rgba(78, 78, 84, 1)'
                : 'rgba(188, 188, 190, 1)',
          }}
        >
          Role Information
        </p>
      </div>
    </div>
  )
}

export default ProgressBar
