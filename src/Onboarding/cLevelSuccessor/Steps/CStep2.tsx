// pages/onboarding/ceo/Step1.tsx
import React from 'react'
import StepComponent from '../../Common/StepComponent'
import { CustomDropdown } from '../../../Components/customDropdown'

const CStep2 = (props: any) => {
  const { setIsVideoSmall, manager, data } = props
  const selectedManager = data?.onboardingOption
    .find((option: any) => option.acf_fc_layout === 'multilevel_dropdown')
    ?.multilevel_dropdown?.find((obj: any) => obj.main_option === manager)

  const options = selectedManager?.sub_options.map((option: any) => ({
    value: option.sub_options,
    label: option.sub_options,
  }))
  
  React.useEffect(() => {
    setIsVideoSmall(false)
  }, [setIsVideoSmall])

  const [industry, setIndustry] = React.useState('')

  return (
    <div>
      <StepComponent heading="My role is" />
      <div className="mt-3 mt-md-4">
        <CustomDropdown
          placeholder="Select Role"
          value={industry}
          onChange={(selected: any) => setIndustry(selected[0]?.value)}
          options={options}
        />
      </div>
    </div>
  )
}

export default CStep2
