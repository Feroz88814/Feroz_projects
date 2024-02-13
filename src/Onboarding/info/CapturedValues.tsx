import React from 'react'
import StepComponent from '../Common/StepComponent'
import styles from '../../Onboarding/Common/Onboarding.module.scss'

const CapturedValues = ({ setIsVideoSmall }: any) => {
  React.useEffect(() => {
    setIsVideoSmall(true)
  }, [setIsVideoSmall])

  const heading =
    'We take it that your approx annual salary is <span class="act-textgradient--slide">$1200k</span>'
  return (
    <div>
      <StepComponent heading={heading} />
      <div className={styles['value-container']}>
        {Array.from({ length: 4 }, (_, index) => (
          <div className={styles.submit_value} key={index}>
            <div>
              <h4>Annual Base Salary</h4>
              <h3>$600k</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CapturedValues
