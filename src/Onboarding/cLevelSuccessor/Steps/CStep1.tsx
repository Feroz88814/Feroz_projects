import React from 'react'
import StepComponent from '../../Common/StepComponent'
import { CustomDropdown } from '../../../Components/customDropdown'

const CStep1 = (props: any) => {
  const {
    setIsVideoSmall,
    data,
    manager,
    setManager,
    handleChangeQut,
    alldata,
  } = props

  const options = data?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({ value: el.items, label: el.items }),
  )
  const defaultValues = options?.filter(
    (va: any) => va.value === alldata[data?.postID]?.answer,
  )

  React.useEffect(() => {
    setIsVideoSmall(false)
    if (defaultValues?.length) {
      setManager(defaultValues)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setIsVideoSmall])

  React.useEffect(() => {
    const qutParam = {
      question_id: data?.postID || 1,
      answer_type: 'myManager',
      answer: manager?.[0]?.value,
      key_attribute: data?.keyAttr,
      sec_data: '',
    }
    handleChangeQut(qutParam)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [manager])

  return (
    <div>
      <StepComponent heading={data?.title} />
      <div className="mt-md-4">
        <CustomDropdown
          placeholder="My Manager is"
          values={manager}
          onChange={(selected: any) => {
            // const matches = selected[0].value.match(/\((.*?)\)/)
            // const role = matches ? matches[1] : null
            selected.length > 0 &&
              localStorage.setItem('user', selected[0].value)
            setManager(selected)
          }}
          options={options}
        />
      </div>
    </div>
  )
}

export default CStep1
