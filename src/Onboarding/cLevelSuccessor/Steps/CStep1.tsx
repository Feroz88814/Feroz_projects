import React from 'react'
import StepComponent from '../../Common/StepComponent'
import { CustomDropdown } from '../../../Components/customDropdown'

const CStep1 = (props: any) => {
  const { setIsVideoSmall, data, manager, setManager } = props

  const options = data?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({ value: el.items, label: el.items }),
  )

  React.useEffect(() => {
    setIsVideoSmall(false)
  }, [setIsVideoSmall])

  
  return (
    <div>
      <StepComponent heading={data?.title || 'Loading...'} />
      <div className="mt-md-4">
        <CustomDropdown
          placeholder="My Manger is"
          values={manager}
          onChange={(selected: any) => setManager(selected)}
          options={options}
        />
      </div>
    </div>
  )
}

export default CStep1
