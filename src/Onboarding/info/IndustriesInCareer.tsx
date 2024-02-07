import React from 'react'
import StepComponent from '../Common/StepComponent'
import MultiSelect from '../../Components/customDropdown/MultiSelect'
import styles from '../../Onboarding/Common/Onboarding.module.scss'

const IndustriesInCareer = ({ data, setIsVideoSmall }: any) => {
  React.useEffect(() => {
    setIsVideoSmall(false)
  }, [setIsVideoSmall])

  return (
    <div className={styles['multi-select']}>
      <StepComponent heading={data?.title} />
      <MultiSelect />
    </div>
  )
}

export default IndustriesInCareer
