// pages/onboarding/ceo/Step1.tsx
import React from 'react'
import StepComponent from '../../Common/StepComponent'
import { CustomDropdown } from '../../../Components/customDropdown'
import { VideoTypeProps } from '../../../Components/Common/commonTypes'

const CStep1 = (props: VideoTypeProps) => {
  const { setIsVideoSmall } = props

  const heading = 'My direct manager is:'
  const options = [
    {
      value: 'Chief Financial Officer (CFO)',
      label: 'Chief Financial Officer (CFO)',
    },
    { value: 'Materials_and_Industrials', label: 'Materials and Industrials' },
    {
      value: 'Chief Operating Officer (COO)',
      label: 'Chief Operating Officer (COO)',
    },
    {
      value: 'Chief Marketing Officer (CMO)',
      label: 'Chief Marketing Officer (CMO)',
    },
    {
      value: 'Chief Information Officer (CIO)',
      label: 'Chief Information Officer (CIO)',
    },
    {
      value: 'Chief Human Resources Officer (CHRO)',
      label: 'Chief Human Resources Officer (CHRO)',
    },
    { value: 'General Counsel (GC)', label: 'General Counsel (GC)' },
    {
      value: 'Consumer_Discretionary_Distribution_and_Retail',
      label: 'Consumer Discretionary Distribution and Retail',
    },
    {
      value: 'Consumer_Staples_Distribution_and_Retail',
      label: 'Consumer Staples Distribution and Retail',
    },
    {
      value: 'Food_Beverage_and_Tobacco',
      label: 'Food, Beverage, and Tobacco',
    },
  ]

  const [industry, setIndustry] = React.useState('')
  React.useEffect(() => {
    setIsVideoSmall(false)
  }, [])
  return (
    <div>
      <StepComponent heading={heading} />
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
