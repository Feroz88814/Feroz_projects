// pages/onboarding/ceo/StepComponent.tsx
import React from 'react'
import styles from '../../Common/StepComponent/StepsComponent.module.scss'

interface StepComponentProps {
  heading: string
  description?: string
}
const headingMap: Record<string, string> = {
  'Revenue growth over the past three years.':
    'Annual Revenue Growth Rate (Current Year vs. Previous Year)',
};
const StepComponent: React.FC<StepComponentProps> = ({
  heading,
  description,
}) => {
const updatedHeading = headingMap[heading] || heading;
  return (
    <div className={styles.act_stepsContent}>
      <h1
        className={`${styles.act_stepsContent_heading} fw-semibold fs-32`}
        dangerouslySetInnerHTML={{ __html: updatedHeading }}
      />
      {description && (
        <p className={`${styles.act_stepsContent_des} fs-20`}>{description}</p>
      )}
    </div>
  )
}

export default StepComponent
