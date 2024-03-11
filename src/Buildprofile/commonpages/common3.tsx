import React, { useEffect, useState } from 'react'
import styles from '../../Onboarding/Common/StepComponent/StepsComponent.module.scss'
import { useRemoveBodyBorder } from '../../Components/Common/Methods'
const Commonpage3 = (props: any) => {
  const { data, handleSelectedvalues, alldata } = props
  useRemoveBodyBorder()
  const [yourRole, SetYourrole] = useState()

  useEffect(() => {
    SetYourrole(alldata?.role)
  }, [])

  useEffect(() => {
    handleSelectedvalues({ role: yourRole })
  }, [yourRole])

  return (
    <div>
      <div className={styles.act_stepsContent}>
        <h1 className={`${styles.act_stepsContent_heading} fw-semibold fs-32`}>
          {' '}
          {data.title || 'Loading...'}
        </h1>
      </div>
      <div className="form-floating form-group act-bgtransparent my-3 me-xl-5 pe-xl-5">
        {data?.onboardingOption[0]?.onboading_dropdown?.map((data: any) => (
          <div key={data.items} style={{ marginBottom: '20px' }}>
            <input
              type="radio"
              name="onboardingOption"
              checked={data.items === yourRole ? true : false}
              onChange={() => {
                SetYourrole(data.items)
              }}
            />
            &nbsp;&nbsp;{data.items || 'Loading...'}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Commonpage3
