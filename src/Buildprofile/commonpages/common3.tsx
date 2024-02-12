import React, { useEffect } from 'react'
import styles from '../../Onboarding/Common/StepComponent/StepsComponent.module.scss'

const Commonpage3 = () => {
  useEffect(() => {
    const body = document.body
    if (body) {
      body.classList.add('removeframeborder')
      return () => {
        body.classList.remove('removeframeborder')
      }
    }
  }, [])

  return (
    <div>
      <div className={styles.act_stepsContent}>
        <h1 className={`${styles.act_stepsContent_heading} fw-semibold fs-32`}>
          {' '}
          What is your role in the company?
        </h1>
      </div>
      <div className="form-floating form-group act-bgtransparent my-3 me-xl-5 pe-xl-5">
        <input type="radio" name="onboardingOption" value="CEO" /> &nbsp; CEO
        <br />
        <br />
        <input type="radio" name="onboardingOption" value="CHRO" /> &nbsp; CHRO
      </div>
    </div>
  )
}

export default Commonpage3
