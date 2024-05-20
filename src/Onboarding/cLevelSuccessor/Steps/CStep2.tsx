// pages/onboarding/ceo/Step1.tsx
import React from 'react'
import StepComponent from '../../Common/StepComponent'
import { CustomDropdown } from '../../../Components/customDropdown'

const CStep2 = (props: any) => {
  const {
    setIsVideoSmall,
    manager,
    data,
    handleChangeQut,
    alldata,
    setRole
  } = props
  const selectedManager = data?.onboardingOption
    .find((option: any) => option.acf_fc_layout === 'multilevel_dropdown')
    ?.multilevel_dropdown?.find((obj: any) => obj.main_option === manager)

  const options = selectedManager?.sub_options.map((option: any) => ({
    value: option.sub_options,
    label: option.sub_options,
  }))
  const defaultValues = options?.filter(
    (va: any) => va.value === alldata[data?.postID + '01' ]?.answer,
  )

  React.useEffect(() => {
    setIsVideoSmall(false)
    if (defaultValues?.length) {
      setIndustry(defaultValues)
    }
  }, [setIsVideoSmall])

  const [industry, setIndustry] = React.useState<any>()
  React.useEffect(() => {
    const qutParam = {
      question_id: data?.postID + '01' || 1,
      answer_type: 'myRole',
      answer: industry?.[0]?.value,
      key_attribute: data?.keyAttr + 'es',
      sec_data: '',
    }
    handleChangeQut(qutParam)
  }, [industry])

  return (
    <div>
      <StepComponent heading="My role is" />
      <div className="mt-3 mt-md-4">
        <CustomDropdown
          placeholder="Select Role"
          values={industry}
          onChange={(selected: any) => {
            setIndustry(selected)
            setRole(selected)
          }}
          options={options}
        />
      </div>
    </div>
  )
}

export default CStep2
