// pages/onboarding/ceo/Step1.tsx
import React from 'react'
import StepComponent from '../../Common/StepComponent'
import { CustomDropdown } from '../../../Components/customDropdown'
import { VideoTypeProps } from '../../../Components/Common/commonTypes'
// import styles from '../../Common/Onboarding.module.scss';

const CIndustry=(props: VideoTypeProps) => {
  const { setIsVideoSmall } = props

  const heading = 'Industry group of my company'
  const description =
    'Actualized provides insights related to your industry group.'
  const options = [
    { value: 'Energy', label: 'Energy' },
    { value: 'Materials_and_Industrials', label: 'Materials and Industrials' },
    {
      value: 'Commercial_and_Professional_services',
      label: 'Commercial and Professional Services',
    },
    { value: 'Transportation', label: 'Transportation' },
    { value: 'Automobile_and_components', label: 'Automobile and Components' },
    {
      value: 'Consumer_durables_and_apparel',
      label: 'Consumer Durables and Apparel',
    },
    { value: 'Customer_services', label: 'Customer Services' },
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
    {
      value: 'Household_and_Personal_Products',
      label: 'Household and Personal Products',
    },
    {
      value: 'Health_Care_Services_and_Equipment',
      label: 'Health Care Services and Equipment',
    },
    {
      value: 'Pharmaceuticals_Biotechnology_and_Life_Sciences',
      label: 'Pharmaceuticals, Biotechnology, and Life Sciences',
    },
    { value: 'Banks', label: 'Banks' },
    { value: 'Financial_Services', label: 'Financial Services' },
    { value: 'Insurance', label: 'Insurance' },
    { value: 'Software_and_Services', label: 'Software and Services' },
    {
      value: 'Technology_Hardware_and_Equipment',
      label: 'Technology Hardware and Equipment',
    },
    {
      value: 'Semiconductors_Semiconductor_Equipment',
      label: 'Semiconductors and Semiconductor Equipment',
    },
    {
      value: 'Telecommunication_Services',
      label: 'Telecommunication Services',
    },
    { value: 'Media_and_Entertainment', label: 'Media and Entertainment' },
    { value: 'Utilities', label: 'Utilities' },
    {
      value: 'Equity_Real_Estate_Investment_Trusts_REITs',
      label: 'Equity Real Estate Investment Trusts (REITs)',
    },
    {
      value: 'Real_Estate_Management_and_Development',
      label: 'Real Estate Management and Development',
    },
    {
      value: 'Tourism_Hospitality_Airlines',
      label: 'Tourism, Hospitality, Airlines',
    },
  ]
  React.useEffect(() => {
    setIsVideoSmall(false)
  }, [])

  const [industry, setIndustry] = React.useState('')

  return (
    <div>
      <StepComponent heading={heading} description={description} />
      <div className='mt-3 mt-md-4'>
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
