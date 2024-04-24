import React, { useState } from 'react'
import StepComponent from '../../Common/StepComponent'
import SpeedoMeter from '../../../Components/Common/SpeedMeter'
import styles from '../../Common/Onboarding.module.scss'
import RangeSlider from '../../../Components/Common/rangeInput'
import { findRange, formatNumber } from '../../../Components/Common/Methods'

const CStep4 = ({ data, handleChangeQut, alldata }: any) => {
  const rcsliderOptions1 = data?.onboardingOption
  const rcsliderOptions = rcsliderOptions1?.map((va: any, index: any) => {
    return {
      ...va,
      steps: index === 0 ? 20 : index === 1 ? 100 : index === 2 ? 100 : 100,
    }
  })
  const defaultValue = alldata[data.postID]?.answer as number
  const defaultOptions = findRange(defaultValue, rcsliderOptions)

  const [selectedOption, setSelectedOption] = useState(
    defaultOptions?.label || rcsliderOptions[0].label,
  )

  const [sliderValue, setSliderValue] = useState<any>(
    defaultValue || rcsliderOptions[0].min,
  )

  const [selectedRange, setSelectedRange] = useState(
    defaultOptions || rcsliderOptions[0],
  )

  const handleSliderChange = (value: any) => {
    setSliderValue(value)
    setErrorLabel(true)
  }

  const handleOptionClick = (option: any) => {
    setSelectedOption(option.label)
    setSelectedRange(option)
    setSliderValue(option.min)
  }
  React.useEffect(() => {
    const qutParam = {
      question_id: data?.postID || 1,
      answer_type: 'cLEmployees',
      answer: Number(sliderValue),
      key_attribute: data?.keyAttr,
      sec_data: 0,
    }
    handleChangeQut(qutParam)
  }, [sliderValue])

  const [errorLabel, setErrorLabel] = useState(false)
  const [silderData, setSliderData] = useState()
  const handleAfterChange = () => {
    setSliderData(sliderValue)
  }
  console.log(silderData)
  return (
    <div className={`${styles.act_stepsgrid} `}>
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
                }}
              />
              {option.label}
            </label>
          ))}
        </div>
        {selectedRange.label !== '100000 and above' && (
          <div className="mt-5 pt-4 pt-md-2">
            <RangeSlider
              min={parseInt(selectedRange.min)}
              max={parseInt(selectedRange.max)}
              value={sliderValue}
              onChange={handleSliderChange}
              onChangeComplete={handleAfterChange}
              unit=""
              step={selectedRange.steps}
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
        )}
      </div>
      <div className="">
        <SpeedoMeter
          dataSet={0}
          title={`Size of your company by Employees`}
          errorLabel={errorLabel}
        />
      </div>
    </div>
  )
}

export default CStep4
