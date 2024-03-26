import React from 'react'
import StepComponent from '../../Common/StepComponent'
import { CustomDropdown } from '../../../Components/customDropdown'

const FirstStep = ({ data, handleChangeQut, alldata }: any) => {
  const options = data?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({ value: el.items, label: el.items }),
  )

  const defaultValues = options?.filter(
    (va: any) => va.value === alldata[data?.postID]?.answer,
  )
  const [role, setRole] = React.useState<any>()
  React.useEffect(() => {
    if (defaultValues?.length) {
      setRole(defaultValues)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  React.useEffect(() => {   
    const qutParam = {
      question_id: data?.postID || 1,
      answer_type: 'cRole',
      answer: role?.[0]?.value,
      key_attribute: data?.keyAttr,
      sec_data: '',
    }
    handleChangeQut(qutParam)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [role])

  return (
    <div>
      <StepComponent heading={data?.title || 'Loading...'} />
      <div className="mt-3 mt-md-4">
        <CustomDropdown
          placeholder="Select Role"
          values={role}
          onChange={(selected: any) => {
            const matches = selected[0].value.match(/\((.*?)\)/);
            const role= matches ? matches[1] : null
            localStorage.setItem("user",role)
            setRole(selected)
          }}
          options={options}
        />
      </div>
    </div>
  )
}

export default FirstStep
