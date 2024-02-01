import React from 'react'
import StepComponent from '../../Common/StepComponent'
import { CustomDropdown } from '../../../Components/customDropdown'

const CStep1 = (props: any) => {
  const { setIsVideoSmall, data } = props

  const options = data?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({ value: el.items, label: el.items }),
  )

  const [industry, setIndustry] = React.useState('')

  React.useEffect(() => {
    setIsVideoSmall(false)
  }, [])

  return (
    <div>
      <StepComponent heading={data?.title || 'Loading...'} />
      <div className="mt-md-4">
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

export default CStep1
