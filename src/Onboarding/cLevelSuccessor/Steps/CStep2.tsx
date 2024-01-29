// pages/onboarding/ceo/Step1.tsx
import React from 'react'
import StepComponent from '../../Common/StepComponent'
import { CustomDropdown } from '../../../Components/customDropdown'
// import styles from '../../Common/Onboarding.module.scss';

const CStep2: React.FC = () => {
  const heading = 'My role is'
  const options = [
    { value: 'Financial Controller', label: 'Financial Controller' },
    { value: 'Corporate Treasurer', label: 'Corporate Treasurer' },
    { value: 'Head of Planning and Analysis', 
    label: 'Head of Planning and Analysis' },
    {
      value: 'Head of Investor Relations',
      label: 'Head of Investor Relations',
    },
  ]

  const [industry, setIndustry] = React.useState('')

  return (
    <div>
      <StepComponent heading={heading}  />
      <div className='mt-md-4'>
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

export default CStep2;
