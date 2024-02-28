import React, { useState } from 'react'
import StepComponent from '../Common/StepComponent'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import BarGraph from '../../Components/Common/BarGraph'
import RangeSliderComponent from '../Common/RangeSliderComponent'

const EmployeesInCompany = ({
  data,
  setIsVideoSmall,
  handleChangeQut,
  answerType,
  alldata,
}: any) => {
  React.useEffect(() => {
    setIsVideoSmall(true)
  }, [setIsVideoSmall])

  const options = data?.onboardingOption || []

  const [selectedOption, setSelectedOption] = React.useState(options[0].label)
  const defaultValue = alldata[data.postID]?.answer as number
  console.log(defaultValue, 'defaultValue')
  const handleOptionClick = (option: any) => {
    setSelectedOption(option.label)
    setSelectedRange(option)
    setSliderValue(option.min)
  }

  const handleSliderChange = (value: number | number[]) => {
    setSliderValue(value)
  }
  const [selectedRange, setSelectedRange] = useState(options[0])

  const [sliderValue, setSliderValue] = useState<any>()

  const [silderData, setSliderData] = React.useState(0)
  const handleAfterChange = () => {
    setSliderData(sliderValue)
  }

  React.useEffect(() => {
    if (sliderValue) {
      const qutParam = {
        question_id: data?.postID || 4,
        answer_type: answerType,
        answer: sliderValue,
        key_attribute: data?.keyAttr,
        sec_data: sliderValue,
      }
      console.log(qutParam, 'qutParam')
      handleChangeQut(qutParam)
    }
  }, [sliderValue])
  console.log(silderData, 'silderData')
  return (
    <div className={styles.act_stepsgrid}>
      <div>
        <StepComponent heading={data?.title} />

        <div className={`${styles.employee_radio} align-items-md-start`}>
          {options.map((option: any) => (
            <label
              key={option.label}
              className={`${styles.act_selectionlabel} act-radiolabel ${
                selectedOption === option.label
                  ? 'act-selectionlabel-checked'
                  : ''
              }`}
            >
              <input
                type="radio"
                name="onboardingOption"
                value={option.label}
                checked={selectedOption === option.label}
                onChange={() => handleOptionClick(option)}
              />
              {option.label}
            </label>
          ))}
          <RangeSliderComponent
            min={selectedRange.min}
            max={selectedRange.max}
            value={sliderValue}
            onChange={handleSliderChange}
            onChangeComplete={handleAfterChange}
            unit_for_min={selectedRange.unit_for_min}
            unit_for_max={selectedRange.unit_for_max}
          />
        </div>
      </div>
      <BarGraph
        value={silderData}
        min={selectedRange.unit_for_min}
        max={selectedRange.unit_for_max}
        heading="Team Size"
      />
    </div>
  )
}

export default EmployeesInCompany
