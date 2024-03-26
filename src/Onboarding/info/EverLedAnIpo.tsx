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

  const defaultValue = alldata[data?.postID]?.answer as string
  const selectedOptions = options.filter((itm) => itm.value === defaultValue)
  const [leadStatus, setLeadStatus] = React.useState<any>()

  React.useEffect(() => {
    if (defaultValue) {
      setLeadStatus(selectedOptions)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultValue])

  React.useEffect(() => {
    const qutParam = {
      question_id: data?.postID,
      answer_type: answerType,
      answer: leadStatus?.[0]?.value || null,
      key_attribute: data?.keyAttr,
      sec_data: leadStatus?.[0]?.value || '',
    }
    handleChangeQut(qutParam)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [leadStatus, data])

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
      <div className={'act-panelcard-highlight'}>
        <Image src={ComingSoon} alt="chart" className={styles.act_chartBox} />
      </div>
    </div>
  )
}

export default EverLedAnIpo
