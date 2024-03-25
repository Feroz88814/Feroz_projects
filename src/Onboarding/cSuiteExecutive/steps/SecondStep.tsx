import React from 'react'
import StepComponent from '../../Common/StepComponent'
import { CustomDropdown } from '../../../Components/customDropdown'

const SecondStep = (props: any) => {
  const { setIsVideoSmall, data, handleChangeQut, alldata } = props

  const options = data?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({
      value: el.items.trim().replaceAll(',', '').replaceAll(' ', '_'),
      label: el.items,
    }),
  )

  const defaultValues = options?.filter(
    (va: any) => va.value === alldata[data?.postID]?.answer,
  )
  console.log('==suit==2', defaultValues)
  const [role, setRole] = React.useState<any>()
  React.useEffect(() => {
    setIsVideoSmall(false)
    if (defaultValues?.length) {
      setRole(defaultValues)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  React.useEffect(() => {
    const qutParam = {
      question_id: data?.postID || 1,
      answer_type: 'industry',
      answer: role?.[0]?.value,
      key_attribute: data?.keyAttr,
      sec_data: '',
    }
    handleChangeQut(qutParam)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [role])

  return (
    <div>
      <StepComponent heading={data?.title} description={data?.subContent} />
      <div className="mt-3 mt-md-4">
        <CustomDropdown
          placeholder="Select Industry Group"
          values={role}
          onChange={(selected: any) => setRole(selected)}
          options={options}
        />
      </div>
    </div>
  )
}

export default SecondStep
