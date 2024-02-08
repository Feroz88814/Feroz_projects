// pages/onboarding/ceo/StepComponent.tsx
import React from 'react'
import styles from '../../Common/StepComponent/StepsComponent.module.scss'

interface StepComponentProps {
  heading: string
  description?: string
}

const StepComponent: React.FC<StepComponentProps> = ({
  heading,
  description,
}) => {
  return (
    <div className={styles.act_stepsContent}>
      <h1
        className={`${styles.act_stepsContent_heading} fw-semibold fs-32`}
        dangerouslySetInnerHTML={{ __html: heading }}
      />
      {description && (
        <p className={`${styles.act_stepsContent_des} fs-20`}>{description}</p>
      )}
    </div>
  )
}

export default StepComponent
