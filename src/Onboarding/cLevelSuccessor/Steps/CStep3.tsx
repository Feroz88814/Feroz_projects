// pages/onboarding/ceo/Step1.tsx
import React, { useState } from 'react'
import StepComponent from '../../Common/StepComponent'
import SpeedoMeter from '../../../Components/Common/SpeedMeter'
import styles from '../../Common/Onboarding.module.scss'
import RangeSlider from '../../../Components/Common/rangeInput'

const CStep3 = (props: any) => {
  const { setIsVideoSmall, data, handleChangeQut } = props

  const rcsliderOptions = data?.onboardingOption

  React.useEffect(() => {
    setIsVideoSmall(true)
  }, [])

  const [selectedOption, setSelectedOption] = useState(rcsliderOptions[0].label)

  const [selectedRange, setSelectedRange] = useState(rcsliderOptions[0])

  const [sliderValue, setSliderValue] = useState<any>(rcsliderOptions[0].min)
  const [activeUnit, setActiveUnit] = useState<any>(
    rcsliderOptions[0].unit_for_min,
  )

  const handleSliderChange = (value: number | number[]) => {
    setSliderValue(value)
  }

  const handleOptionClick = (option: any) => {
    setSelectedOption(option.label)
    setSelectedRange(option)
    setActiveUnit(option.unit_for_min)
  }
  React.useEffect(() => {
    const convertValue =
      sliderValue + (activeUnit === 'Mn' ? '000000' : '000000000')
    const qutParam = {
      question_id: data?.postID || 1,
      answer_type: 'cLRevenue',
      answer: Number(convertValue),
    }
    handleChangeQut(qutParam)
  }, [sliderValue])

  return (
    <div className={`${styles.act_stepsgrid} `}>
      <div>
        <StepComponent heading={data?.title} description={data?.subContent} />

        <div className={`${styles.act_radiogroup} align-items-md-start`}>
          {rcsliderOptions.map((option: any) => (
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
            max={selectedRange.max === '1' ? 1000 : parseInt(selectedRange.max)}
            value={sliderValue}
            onChange={handleSliderChange}
            unit={selectedRange.unit_for_min}
          />
          <div className="d-flex justify-content-between mt-1">
            <span>
              {selectedRange.min} {selectedRange.unit_for_min}{' '}
            </span>
            <span>
              {selectedRange.max} {selectedRange.unit_for_max}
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

export default CStep3
