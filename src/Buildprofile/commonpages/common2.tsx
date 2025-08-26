import React, { useEffect } from 'react'
import styles from '../../Onboarding/Common/StepComponent/StepsComponent.module.scss'
import { CustomDropdown } from '../../Components/customDropdown'
import { useRemoveBodyBorder } from '../../Components/Common/Methods'
import { useDispatch } from 'react-redux'
import { setTitle } from '../../stores/slices/buildprofileSlice'
const Commonpage2 = (props: any) => {
  const { data, handleSelectedvalues, alldata } = props
  const [industry, setIndustry] = React.useState<any>()
  const dispatch = useDispatch()
  useRemoveBodyBorder()
  const options = data?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({ value: el.items, label: el.items }),
  )
  useEffect(() => {
    const selectedVal = options?.filter(
      (va: any) => va.value === alldata?.industry_group,
    )
    if (selectedVal?.length) {
      setIndustry(selectedVal)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    handleSelectedvalues({ industry_group: industry?.[0]?.value })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [industry])
  useEffect(() => {
    if (data?.title) {
      dispatch(setTitle(data.title))
    }
  }, [data?.title, dispatch])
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
          name="industry_group"
          onChange={(selected: any) => setIndustry(selected)}
          options={options}
        />
      </div>
    </div>
  )
}

export default Commonpage2
