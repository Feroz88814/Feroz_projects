import React, { useEffect } from 'react'
import styles from '../../Onboarding/Common/StepComponent/StepsComponent.module.scss'

const Commonpage3 = (props: any) => {
  const { data } = props
  // console.log('--6--', data?.onboardingOption[0]?.onboading_dropdown)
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
          {data.title}
        </h1>
      </div>
      <div className="form-floating form-group act-bgtransparent my-3 me-xl-5 pe-xl-5">
        {data?.onboardingOption[0]?.onboading_dropdown?.map((data: any) => (
          <div key={data.items} style={{ marginBottom: '20px' }}>
            <input type="radio" name="onboardingOption" value="CEO" />
            &nbsp;&nbsp;{data.items}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Commonpage3
