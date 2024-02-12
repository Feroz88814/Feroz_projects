import React, { useState, useEffect } from 'react'
import styles from '../../Onboarding/Common/StepComponent/StepsComponent.module.scss'
import { CustomDropdown } from '../../Components/customDropdown'

const Commonpage2 = (props: any) => {
  const { data } = props

  const [industry, setIndustry] = React.useState()
  useEffect(() => {
    const body = document.body
    if (body) {
      body.classList.add('removeframeborder')
      return () => {
        body.classList.remove('removeframeborder')
      }
    }
  }, [])
  const options = data?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({ value: el.items, label: el.items }),
  )

  return (
    <div>
      <div className={styles.act_stepsContent}>
        <h1 className={`${styles.act_stepsContent_heading} fw-semibold fs-32`}>
          {' '}
          Industry group of your company:
        </h1>

        <p className={`${styles.act_stepsContent_des} fs-20`}>
          Actualized provides insights related to your industry group.
        </p>
      </div>
      <div className="form-floating form-group act-bgtransparent my-3 me-xl-5 pe-xl-5">
        <CustomDropdown
          placeholder="Select Industry"
          values={industry}
          onChange={(selected: any) => setIndustry(selected)}
          options={options}
        />
      </div>
    </div>
  )
}

export default Commonpage2
