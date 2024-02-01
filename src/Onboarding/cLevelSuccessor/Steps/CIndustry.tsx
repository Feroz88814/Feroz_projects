// pages/onboarding/ceo/Step1.tsx
import React from 'react'
import StepComponent from '../../Common/StepComponent'
import { CustomDropdown } from '../../../Components/customDropdown'

const CIndustry = (props: any) => {
  const { setIsVideoSmall, data } = props

  React.useEffect(() => {
    setIsVideoSmall(false)
  }, [])

  const options = data?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({ value: el.items, label: el.items }),
  )

  const [industry, setIndustry] = React.useState('')

  return (
    <div>
      <StepComponent heading={data?.title} description={data?.subContent} />
      <div className="mt-3 mt-md-4">
        <CustomDropdown
          placeholder="Select Industry"
          value={industry}
          onChange={(selected: any) => setIndustry(selected[0]?.value)}
          options={options}
        />
      </div>
    </div>
  )
}

export default CIndustry
