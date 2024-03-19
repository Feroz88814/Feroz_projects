import React from 'react'
import StepComponent from '../../Common/StepComponent'
import { CustomDropdown } from '../../../Components/customDropdown'

const Step1 = (props: any) => {
  const { setIsVideoSmall, data, handleChangeQut, alldata } = props

  React.useEffect(() => {
    setIsVideoSmall(false)
  }, [setIsVideoSmall])

  const options = data?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({
      value: el.items.replaceAll(',', '').replaceAll(' ', '_'),
      label: el.items,
    }),
  )

  const defaultValues = options?.filter(
    (va: any) => va.value === alldata[data?.postID]?.answer,
  )
  const [industry, setIndustry] = React.useState<any>()
  React.useEffect(() => {
    if (defaultValues?.length) {
      setIndustry(defaultValues)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  React.useEffect(() => {
    const qutParam = {
      question_id: data?.postID || 1,
      answer_type: 'industry',
      answer: industry?.[0]?.value,
      key_attribute: data?.keyAttr,
      sec_data: '',
    }
    handleChangeQut(qutParam)
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
