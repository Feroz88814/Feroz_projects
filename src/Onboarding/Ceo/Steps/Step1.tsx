import React from 'react'
import StepComponent from '../../Common/StepComponent'
import { CustomDropdown } from '../../../Components/customDropdown'

const Step1 = (props: any) => {
  const { setIsVideoSmall, data, handleChangeQut } = props

  React.useEffect(() => {
    setIsVideoSmall(false)
  }, [setIsVideoSmall])

  const options = data?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({ value: el.items, label: el.items }),
  )

  const [industry, setIndustry] = React.useState<any>()
  React.useEffect(() => {
    const qutParam = {
      question_id: data?.postId || 1,
      answer_type: 'userType',
      answer: industry?.[0]?.value,
    }
    handleChangeQut(qutParam)
  }, [industry])

  return (
    <div>
      <StepComponent
        heading={data?.title || 'Loading...'}
        description={data?.subContent || 'Loading...'}
      />

      <div className="mt-md-4">
        <CustomDropdown
          placeholder="Select Industry"
          values={industry}
          onChange={(selected: any) => {
            setIndustry(selected)
          }}
          options={options}
        />
      </div>
    </div>
  )
}

export default Step1
