import React, { useEffect, useState } from 'react'
import styles from '../../Onboarding/Common/StepComponent/StepsComponent.module.scss'
import { useRemoveBodyBorder } from '../../Components/Common/Methods'
import { useDispatch } from 'react-redux'
import { setTitle } from '../../stores/slices/buildprofileSlice'
const Commonpage3 = (props: any) => {
  const { data, handleSelectedvalues, alldata } = props
  useRemoveBodyBorder()
  const [yourRole, SetYourrole] = useState()
  const dispatch = useDispatch()
  useEffect(() => {
    SetYourrole(alldata?.role)
  }, [dispatch])

  useEffect(() => {
    handleSelectedvalues({ role: yourRole })
  }, [yourRole])
  useEffect(() => {
    if (alldata?.role) {
      dispatch(setTitle(alldata?.role))
    }
  }, [alldata?.role, dispatch])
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
          <div key={data.items} className={`d-flex gap-3 mb-3 `}>
            <input
              type="radio"
              name="onboardingOption"
              style={{ height: '23px', width: '17px', cursor: "pointer" }}
              checked={data.items === yourRole}
              onChange={() => {
                SetYourrole(data.items)
              }}
            />
            {/* &nbsp;&nbsp;&nbsp;&nbsp; */}
            <span className={`fs-20 fw-medium ${data.items === yourRole ? 'selected' : ''}`}>
              {data.items || 'Loading...'}
            </span>
          </div>
        ))}
      </div>

    </div>
  )
}

export default Commonpage3
