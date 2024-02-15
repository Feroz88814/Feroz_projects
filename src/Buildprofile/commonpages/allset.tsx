import React from 'react'
import { useRemoveBodyBorder } from '../../Components/Common/Methods'
import styles from '../../Onboarding/Common/StepComponent/StepsComponent.module.scss'
const AllSet = () => {
  useRemoveBodyBorder()
  return (
    <div className={styles.act_stepsContentContainer}>
      <div className={styles.act_stepsContent}>
        <h1 className={`${styles.act_stepsContent} fw-semibold fs-32`}>
          All set!
        </h1>

        <p className={`${styles.act_stepsContent_des} fs-20`}>
          The next section includes few questions about <br /> your company.
        </p>
      </div>
    </div>
  )
}

export default AllSet
