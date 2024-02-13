import React from 'react'
import styles from '../../Onboarding/Common/StepComponent/StepsComponent.module.scss'
import { CustomDropdown } from '../../Components/customDropdown'
import { useRemoveBodyBorder } from '../../Components/Common/Methods'
const Commonpage2 = (props: any) => {
  const { data } = props
  const [industry, setIndustry] = React.useState()
  useRemoveBodyBorder()
  const options = data?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({ value: el.items, label: el.items }),
  )

  return (
    <div>
      <div className={styles.act_stepsContent}>
        <h1 className={`${styles.act_stepsContent_heading} fw-semibold fs-32`}>
          {data?.title || 'Loading...'}:
        </h1>

        <p className={`${styles.act_stepsContent_des} fs-20`}>
          {data?.subContent || 'Loading...'}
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
