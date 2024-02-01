import React from 'react'
import StepComponent from '../../Common/StepComponent'
import { CustomDropdown } from '../../../Components/customDropdown'

const SecondStep = (props: any) => {
  const { setIsVideoSmall, data } = props
  
  React.useEffect(() => {
    setIsVideoSmall(false)
  }, [])

  const [role, setRole] = React.useState('')

  const options = data?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({ value: el.items, label: el.items }),
  )

  return (
    <div>
      <StepComponent heading={data?.title} description={data?.subContent} />
      <div className="mt-3 mt-md-4">
        <CustomDropdown
          placeholder="Select Industry Group"
          value={role}
          onChange={(selected: any) => setRole(selected[0]?.value)}
          options={options}
        />
      </div>
    </div>
  )
}

export default SecondStep
