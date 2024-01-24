// pages/onboarding/ceo/Step1.tsx
import React, {useState} from 'react'
import StepComponent from '../../Common/StepComponent'
import SpeedoMeter from '../../../Components/Common/SpeedMeter'
import styles from '../../Common/Onboarding.module.scss'
// import styles from '../../Common/Onboarding.module.scss';
import RangeSlider from '../../../Components/Common/rangeInput'


interface rcsliderOption {
    id: any
    value: string
    label: string
  }
  
  const rcsliderOptions: rcsliderOption[] = [
    { id: 1, value: '10 to 100,000', label: '10 to 100,000' },
    { id: 2, value: 'Above 100,000 to Above 500,000', label: 'Above 100,000 to Above 500,000' },
  ]

const Step3: React.FC = () => {
  const heading = 'Number of employees in my company:'
  const description =
    'Number of employees is one of the factors to compare the size of your role with the market.'


  const [selectedOption, setSelectedOption] = useState<string | null>(null)

  const [sliderValue, setSliderValue] = useState<[number, number]>([0, 100])

  const handleSliderChange = (value: number | number[]) => {
    setSliderValue(value as [number, number])
  }

  const handleOptionClick = (option: string) => {
    setSelectedOption(option)
  }

  return (
    <div className={styles.act_stepsgrid}>
      <div>
        <StepComponent heading={heading} description={description} />
        <div className={`${styles.act_radiogroup} align-items-md-start`}>
          {rcsliderOptions.map((option) => (
            <label
              className={`${styles.act_selectionlabel} act-radiolabel ${
                selectedOption === option.value
                  ? 'act-selectionlabel-checked'
                  : ''
              }`}
              key={option.value}
            >
              <input
                type="radio"
                name="onboardingOption"
                id={option.id}
                value={option.value}
                defaultChecked={selectedOption === option.value}
                checked={selectedOption === option.value}
                onChange={() => handleOptionClick(option.value)}
              />
              {option.label}
            </label>
          ))}
        </div>
        <div className="mt-md-5">
          <RangeSlider
            min={10}
            max={100000}
            value={sliderValue}
            onChange={handleSliderChange}
          />
        </div>
      </div>
      <div className="">
        <SpeedoMeter />
      </div>
    </div>
  )
}

export default Step3
