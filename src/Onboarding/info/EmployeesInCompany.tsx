import React, { useState } from 'react'
import StepComponent from '../Common/StepComponent'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import BarGraph from '../../Components/Common/BarGraph'
import RangeSliderComponent from '../Common/RangeSliderComponent'

const EmployeesInCompany = ({ data, setIsVideoSmall }: any) => {
  React.useEffect(() => {
    setIsVideoSmall(true)
  }, [setIsVideoSmall])

  const options = data?.onboardingOption || []

  const [selectedOption, setSelectedOption] = React.useState(options[0].label)

  const handleOptionClick = (option: any) => {
    setSelectedOption(option.label)
    setSelectedRange(option)
    setSliderValue(option.min)
  }

  const handleSliderChange = (value: number | number[]) => {
    setSliderValue(value)
  }
  const [selectedRange, setSelectedRange] = useState(options[0])

  const [sliderValue, setSliderValue] = useState<any>(options[0].min)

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
            unit_for_min={selectedRange.unit_for_min}
            unit_for_max={selectedRange.unit_for_max}
          />
        </div>
      </div>
      <BarGraph value={20} min={0} max={50} heading="Team Size" />
    </div>
  )
}

export default EmployeesInCompany
