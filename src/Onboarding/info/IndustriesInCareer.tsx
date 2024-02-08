import React from 'react'
import StepComponent from '../Common/StepComponent'
import MultiSelect from '../../Components/customDropdown/MultiSelect'
import styles from '../../Onboarding/Common/Onboarding.module.scss'

const IndustriesInCareer = ({ data, setIsVideoSmall }: any) => {
  React.useEffect(() => {
    setIsVideoSmall(false)
  }, [setIsVideoSmall])

  const options = data?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({ value: el.items, label: el.items }),
  )
  console.log('raj', options)
  return (
    <div className={styles['multi-select']}>
      <StepComponent heading={data?.title} />
      <MultiSelect options={options} />
    </div>
  )
}

export default IndustriesInCareer
