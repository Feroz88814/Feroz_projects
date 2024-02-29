import React from 'react'
import StepComponent from '../Common/StepComponent'
import ComingSoon from '../../../public/images/coming-soon.png'
import Image from 'next/image'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import { CustomDropdown } from '../../Components/customDropdown'

const EverLedAnIpo = ({ data, handleChangeQut, answerType, alldata }: any) => {
  const options = [
    { label: 'Yes', value: 'Yes' },
    { label: 'No', value: 'No' },
  ]

  console.log(alldata)
  const [leadStatus, setLeadStatus] = React.useState<any>()

  React.useEffect(() => {
    console.log('raj', leadStatus)
    const qutParam = {
      question_id: data?.postID ,
      answer_type: answerType,
      answer: leadStatus?.value,
      key_attribute: data?.keyAttr,
      sec_data: leadStatus?.value,
    }
    handleChangeQut(qutParam)
  }, [leadStatus])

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
