// pages/onboarding/ceo/Step1.tsx
import React, { useState } from 'react'
import StepComponent from '../../Common/StepComponent'
import SpeedoMeter from '../../../Components/Common/SpeedMeter'
import styles from '../../Common/Onboarding.module.scss'
import RangeSlider from '../../../Components/Common/rangeInput'

interface rcsliderOption {
  id: any
  value: string
  label: string
}

const rcsliderOptions: rcsliderOption[] = [
  { id: 1, value: '50 Mn to 1 Bn', label: '50 Mn to 1 Bn' },
  { id: 2, value: 'Over 1 Bn to 700 Bn', label: 'Over 1 Bn to 700 Bn' },
]

const Step2: React.FC = () => {
  const heading = 'My companys annual revenue is:'
  const description =
    'Annual revenue is one of the factors to compare the size or your role with the market.'

    const [selectedOption, setSelectedOption] = useState<string | null>(
      rcsliderOptions[0].value
    );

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
            min={50}
            max={1000}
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

export default Step2
