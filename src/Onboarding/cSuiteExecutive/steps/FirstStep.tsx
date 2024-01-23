import React from 'react'
import StepComponent from '../../Common/StepComponent'
import { CustomDropdown } from '../../../Components/customDropdown'

const FirstStep = () => {
  const [role, setRole] = React.useState('')
  const options = [
    { value: 'CFO', label: 'Chief Financial Officer (CFO)' },
    { value: 'COO', label: 'Chief Operating Officer (COO)' },
    { value: 'CMO', label: 'Chief Marketing Officer (CMO)' },
    { value: 'CIO', label: 'Chief Information Officer (CIO)' },
    { value: 'CHRO', label: 'Chief Human Resources Officer (CHRO)' },
    { value: 'GC', label: 'General Counsel (GC)' },
    { value: 'CDO', label: 'Chief Data Officer (CDO)' },
    { value: 'CTO', label: 'Chief Technology Officer (CTO)' },
    { value: 'CPO', label: 'Chief Product Officer (CPO)' },
    { value: 'CAO', label: 'Chief Analytics Officer (CAO)' },
    { value: 'CDO', label: 'Chief Digital Officer (CDO)' },
    { value: 'CXO', label: 'Chief Experience Officer (CXO)' },
    { value: 'CSO', label: 'Chief Sustainability Officer (CSO)' },
    {
      value: 'Business_Unit_Head',
      label: 'Head of a Business Unit (reporting to a CEO)',
    },
    { value: 'CGO', label: 'Chief Growth Officer (CGO)' },
  ]

  return (
    <div>
      <StepComponent heading="My role is" />
      <div style={{width:'600px',marginTop:'40px'}}>
        <CustomDropdown
          placeholder="Select Industry"
          value={role}
          onChange={(selected: any) => setRole(selected[0]?.value)}
          options={options}
        />
      </div>
    </div>
  )
}

export default FirstStep
