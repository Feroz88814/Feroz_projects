// pages/onboarding/ceo/Step1.tsx
import React, { useState } from 'react'
import StepComponent from '../../Common/StepComponent'
import SpeedoMeter from '../../../Components/Common/SpeedMeter'
import styles from '../../Common/Onboarding.module.scss'
import RangeSlider from '../../../Components/Common/rangeInput'
import { VideoTypeProps } from '../../../Components/Common/commonTypes'
// import { useGlobalState } from '../../../GlobalStateContext/GlobalStateContext'

const rcsliderOptions = [
  {
    id: 1,
    value: '50 Mn to 1 Bn',
    label: '50 Mn to 1 Bn',
    min: 50,
    max: 1000,
    unit: 'MN',
  },
  {
    id: 2,
    value: 'Over 1 Bn to 700 Bn',
    label: 'Over 1 Bn to 700 Bn',
    min: 1,
    max: 700,
    unit: 'BN',
  },
]

const Step2 = (props: VideoTypeProps) => {
  const { setIsVideoSmall } = props
  React.useEffect(() => {
    setIsVideoSmall(true)
  }, [])

  const heading = 'My companys annual revenue is:'
  const description =
    'Annual revenue is one of the factors to compare the size or your role with the market.'

  const [selectedOption, setSelectedOption] = useState<string | null>(
    rcsliderOptions[0].value,
  )

  const [selectedRange, setSelectedRange] = useState(rcsliderOptions[0])

  const [sliderValue, setSliderValue] = useState<[number, number]>([0, 100])
  const handleSliderChange = (value: number | number[]) => {
    setSliderValue(value as [number, number])
  }

  const handleOptionClick = (option: any) => {
    setSelectedOption(option.value)
    setSelectedRange(option)
  }

  return (
    <div className={`${styles.act_stepsgrid} act-rangesliderinfo`}>
      <div>
        <StepComponent heading={heading} description={description} />
        <div className={`${styles.act_radiogroup} align-items-md-start`}>
          {rcsliderOptions.map((option) => (
            <label
              key={option.value}
              className={`${styles.act_selectionlabel} act-radiolabel ${
                selectedOption === option.value
                  ? 'act-selectionlabel-checked'
                  : ''
              }`}
            >
              <input
                type="radio"
                name="onboardingOption"
                // id={option.id}
                value={option.value}
                checked={selectedOption === option.value}
                onChange={() => {
                  handleOptionClick(option)
                  setSliderValue(0 as any)
                }}
              />
              {option.label}
            </label>
          ))}
        </div>
        <div className="mt-5 pt-3 pt-md-2">
          <RangeSlider
            min={selectedRange.min}
            max={selectedRange.max}
            value={sliderValue}
            onChange={handleSliderChange}
            unit={selectedRange.unit}
          />
          <div className="d-flex justify-content-between mt-1">
            <span>
              {selectedRange.min} {selectedRange.unit}{' '}
            </span>
            <span>
              {selectedRange.max} {selectedRange.unit}
            </span>
          </div>
          <p
            className="fs-14 mt-3"
            style={{ fontStyle: 'italic', color: 'rgba(50, 50, 50, 0.75)' }}
          >
            Slide to change numbers
          </p>
        </div>
      </div>
      <div className="">
        <SpeedoMeter />
      </div>
    </div>
  )
}

export default Step2
