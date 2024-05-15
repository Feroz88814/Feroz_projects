import React, { useState } from 'react'
import StepComponent from '../Common/StepComponent'
import MultiSelect from '../../Components/customDropdown/MultiSelect'
import styles from '../../Onboarding/Common/Onboarding.module.scss'

const IndustriesInCareer = ({
  data,
  setIsVideoSmall,
  handleChangeQut,
  answerType,
  alldata,
}: any) => {
  React.useEffect(() => {
    setIsVideoSmall(false)
  }, [setIsVideoSmall])

  const options = data?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({
      value: el.items.replaceAll(',', '').replaceAll(' ', '_'),
      label: el.items,
    }),
  )
  const defaultValue = alldata[data?.postID]?.answer || []
  const defaultSelected = options?.filter(
    (va: any) => defaultValue?.includes(va.value),
  )
  const [selectedvalues, setSelectedvalues] = useState(defaultSelected || [])
  React.useEffect(() => {
    const qutParam = {
      question_id: data?.postID || 1,
      answer_type: answerType,
      answer: selectedvalues?.map((obj: any) => obj.value),
      key_attribute: data?.keyAttr,
      sec_data: '',
    }
    handleChangeQut(qutParam)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedvalues])

  return (
    <div className={`${styles['multi-select']} pt-2 pt-md-3`}>
      <StepComponent heading={data?.title} />
      <MultiSelect
        options={options}
        setSelectedvalues={setSelectedvalues}
        selectedvalues={selectedvalues}
        isClearable={false}
        placeholder="Select Industry Sector"
      />
    </div>
  )
}

export default IndustriesInCareer
