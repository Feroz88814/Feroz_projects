import React from 'react'
import StepComponent from '../Common/StepComponent'
import ComingSoon from '../../../public/images/coming-soon.png'
import Image from 'next/image'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import { CustomDropdown } from '../../Components/customDropdown'

const EverLedAnIpo = ({ data }: any) => {
  const options = [
    { label: 'Yes', value: 'Yes' },
    { label: 'No', value: 'No' },
  ]
  const [leadStatus, setLeadStatus] = React.useState()
  return (
    <div className={styles.act_stepsgrid}>
      <div>
        <StepComponent heading={data?.title} />
        <CustomDropdown
          options={options}
          placeholder="Select Option"
          onChange={(selected: any) => setLeadStatus(selected)}
          values={leadStatus}
        />
      </div>
      <Image src={ComingSoon} alt="chart" />
    </div>
  )
}

export default EverLedAnIpo
