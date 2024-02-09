import React, { useState } from 'react'
import StepComponent from '../../Common/StepComponent'
import SpeedoMeter from '../../../Components/Common/SpeedMeter'
import styles from '../../Common/Onboarding.module.scss'
import RangeSlider from '../../../Components/Common/rangeInput'
import { formatNumber } from '../../../Components/Common/Methods'

const FourthStep = ({ data, handleChangeQut }: any) => {
  const rcsliderOptions = data?.onboardingOption

  const [selectedOption, setSelectedOption] = useState(rcsliderOptions[0].label)

  const [sliderValue, setSliderValue] = useState<[number, number]>([0, 100])

  const [selectedRange, setSelectedRange] = useState(rcsliderOptions[0])

  const handleSliderChange = (value: number | number[]) => {
    setSliderValue(value as [number, number])
  }

  const handleOptionClick = (option: any) => {
    setSelectedOption(option.label)
    setSelectedRange(option)
  }
  React.useEffect(() => {
    const qutParam = {
      question_id: data?.postID || 2,
      answer_type: 'cEmployees',
      answer: sliderValue,
    }
    handleChangeQut(qutParam)
  }, [sliderValue])

  return (
    <div className={`${styles.act_stepsgrid} act-rangesliderinfo`}>
      <div>
        <StepComponent heading={data?.title} description={data?.subContent} />
        <div className={`${styles.act_radiogroup} align-items-md-start`}>
          {rcsliderOptions.map((option: any) => (
            <label
              className={`${styles.act_selectionlabel} act-radiolabel ${
                selectedOption === option.label
                  ? 'act-selectionlabel-checked'
                  : ''
              }`}
              key={option.value}
            >
              <input
                type="radio"
                name="onboardingOption"
                value={option.label}
                checked={selectedOption === option.label}
                onChange={() => {
                  handleOptionClick(option)
                  setSliderValue(0 as any)
                }}
              />
              {option.label}
            </label>
          ))}
        </div>

        <div className="mt-md-5 pt-2">
          <RangeSlider
            min={parseInt(selectedRange.min)}
            max={parseInt(selectedRange.max)}
            value={sliderValue}
            onChange={handleSliderChange}
            unit=""
          />

          <div className="d-flex justify-content-between mt-1">
            <span>
              {formatNumber(parseInt(selectedRange.min))}{' '}
              {selectedRange.unit_for_min}{' '}
            </span>
            <span>
              {formatNumber(parseInt(selectedRange.max))} {selectedRange.unit}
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

export default FourthStep
