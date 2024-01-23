// pages/onboarding/ceo/Step1.tsx
import React from 'react'
import StepComponent from '../../Common/StepComponent'
import { CustomDropdown } from '../../../Components/customDropdown'
// import styles from '../../Common/Onboarding.module.scss';

const Step1: React.FC = () => {
  const heading = 'Industry group of my company'
  const description =
    'Actualized provides insights related to your industry group.'
  const options = [
    { value: 'Energy', label: 'Energy' },
    {
      value: 'Commercial_and_Professional_services',
      label: 'Commercial_and_Professional_services',
    },
    { value: 'Transportation', label: 'Transportation' },
    { value: 'Automobile and Components', label: 'Automobile and Components' },
    {
      value: 'Consumer Durables and Apparel',
      label: 'Consumer Durables and Apparel',
    },
    { value: 'Customer Services', label: 'Customer Services' },
  ]

  const [industry, setIndustry] = React.useState('')

  return (
    <div>
      <StepComponent heading={heading} description={description} />
      <div>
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

export default Step1
