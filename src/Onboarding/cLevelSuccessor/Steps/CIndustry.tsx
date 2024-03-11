// pages/onboarding/ceo/Step1.tsx
import React from 'react'
import StepComponent from '../../Common/StepComponent'
import { CustomDropdown } from '../../../Components/customDropdown'

const CIndustry = (props: any) => {
  const { setIsVideoSmall, data, handleChangeQut, alldata } = props

  const options = data?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({
      value: el.items.trim("").replaceAll(',', '').replaceAll(' ', '_'),
      label: el.items,
    }),
  )
  const defaultValues = options?.filter(
    (va: any) => va.value === alldata[data?.postID]?.answer,
  )
  React.useEffect(() => {
    if (defaultValues?.length) {
      setIndustry(defaultValues)
    }
    setIsVideoSmall(false)
  }, [])

  const [industry, setIndustry] = React.useState<any>()
  React.useEffect(() => {
    const qutParam = {
      question_id: data?.postID || 1,
      answer_type: 'cLIndustry',
      answer: industry?.[0]?.value,
      key_attribute: data?.keyAttr,
      sec_data: '',
    }
    handleChangeQut(qutParam)
  }, [industry])

  return (
    <div>
      <StepComponent heading={data?.title} description={data?.subContent} />
      <div className="mt-3 mt-md-4">
        <CustomDropdown
          placeholder="Select Industry"
          values={industry}
          onChange={(selected: any) => setIndustry(selected)}
          options={options}
        />
      </div>
    </div>
  )
}

export default CIndustry
