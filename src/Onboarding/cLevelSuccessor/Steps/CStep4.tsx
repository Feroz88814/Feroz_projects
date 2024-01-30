// pages/onboarding/ceo/Step1.tsx
import React, { useState } from 'react'
import StepComponent from '../../Common/StepComponent'
import SpeedoMeter from '../../../Components/Common/SpeedMeter'
import styles from '../../Common/Onboarding.module.scss'
// import styles from '../../Common/Onboarding.module.scss';
import RangeSlider from '../../../Components/Common/rangeInput'
import { VideoTypeProps } from '../../../Components/Common/commonTypes'

const rcsliderOptions = [
  {
    id: 1,
    value: '10 to 100,000',
    label: '10 to 100,000',
    min: 10,
    max: 100000,
    unit: '',
  },
  {
    id: 2,
    value: 'Above 100,000 to Above 500,000',
    label: 'Above 100,000 to Above 500,000',
    min: 100000,
    max: 500000,
    unit: '',
  },
]

const CStep4 = (props: VideoTypeProps) => {
  const { setIsVideoSmall } = props
  React.useEffect(() => {
    setIsVideoSmall(true)
  }, [])

  const heading = 'Number of employees in my company:'
  const description =
    'Number of employees is one of the factors to compare the size of your role with the market.'

  const [selectedOption, setSelectedOption] = useState<string | null>(
    rcsliderOptions[0].value,
  )
  const [sliderValue, setSliderValue] = useState<[number, number]>([0, 100])

  const [selectedRange, setSelectedRange] = useState(rcsliderOptions[0])

  const handleSliderChange = (value: number | number[]) => {
    setSliderValue(value as [number, number])
  }

  const handleOptionClick = (option: any) => {
    setSelectedOption(option.value)
    setSelectedRange(option)
  }

    // adding comma after three zeros
    const formatNumber = (number: number) => {
      return number.toLocaleString('en-US', {
        minimumFractionDigits: 0,
        useGrouping: true,
      });
    };
  

  return (
    <div className={`${styles.act_stepsgrid} act-rangesliderinfo`}>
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
          {/* marks */}
          <div className="d-flex justify-content-between mt-1">
            <span>
            {formatNumber(selectedRange.min)} {selectedRange.unit}{' '}
            </span>
            <span>
            {formatNumber(selectedRange.max)} {selectedRange.unit}
            </span>
          </div>
          <p className='fs-14 mt-3' style={{fontStyle: 'italic', color: 'rgba(50, 50, 50, 0.75)'}}>Slide to change numbers</p>
        </div>
      </div>
      <div className="">
        <SpeedoMeter />
      </div>
    </div>
  )
}

export default CStep4
