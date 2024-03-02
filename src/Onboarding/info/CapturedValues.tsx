import React from 'react'
import StepComponent from '../Common/StepComponent'
import styles from '../../Onboarding/Common/Onboarding.module.scss'

const CapturedValues = ({ setIsVideoSmall, alldata }: any) => {
  React.useEffect(() => {
    setIsVideoSmall(true)
  }, [setIsVideoSmall])
  console.log(alldata, 'alldata')
  const heading =
    'We take it that your approx annual salary is <span class="act-textgradient--slide">$1200k</span>'
  return (
    <div>
      <StepComponent heading={heading} />
      <div className={styles['value-container']}>
        <div className="row">
          <div className={`${styles.submit_value} col-6`}>
            <div style={{ minWidth: '250px' }}>
              <h4>Annual Base Salary</h4>
              <h3>$600k</h3>
            </div>
          </div>
          <div className={`${styles.submit_value} col-6`}>
            <div style={{ minWidth: '250px' }}>
              <h4>Annual Bonus</h4>
              <h3>$600k</h3>
            </div>
          </div>
        </div>
        <div className="row">
          <div className={`${styles.submit_value} col-6`}>
            <div>
              <h4>Annual Stock Grant</h4>
              <h3>$600k</h3>
            </div>
          </div>
          <div className={`${styles.submit_value} col-6`}>
            <div>
              <h4>Value of stock options</h4>
              <h3>$600k</h3>
            </div>
          </div>
        </div>
        {/* {Array.from({ length: 4 }, (_, index) => (
          <div className={styles.submit_value} key={index}>
            <div>
              <h4>Annual Base Salary</h4>
              <h3>$600k</h3>
            </div>
          </div>
        ))} */}
      </div>
    </div>
  )
}

export default CapturedValues
