import React, { useState } from 'react'
import StepComponent from '../../Common/StepComponent'
import SpeedoMeter from '../../../Components/Common/SpeedMeter'
import styles from '../../Common/Onboarding.module.scss'
import RangeSlider from '../../../Components/Common/rangeInput'
import { formatNumber } from '../../../Components/Common/Methods'

const Step3 = ({ data, handleChangeQut, alldata }: any) => {
  const rcsliderOptions = data?.onboardingOption

  const defaultValue = alldata[data.postID]?.answer as number
  // const defaultOptions = rcsliderOptions.filter(
  //   (va: any) => va.max < defaultValue,
  // )
  const [selectedOption, setSelectedOption] = useState(rcsliderOptions[0].label)

  const [selectedRange, setSelectedRange] = useState(rcsliderOptions[0])
  const [sliderValue, setSliderValue] = useState<any>(
    defaultValue || Number(rcsliderOptions[0].min),
  )

  const handleSliderChange = (value: number | number[]) => {
    setSliderValue(value)
  }

  const handleOptionClick = (option: any) => {
    setSelectedOption(option.label)
    setSelectedRange(option)
    setSliderValue(Number(option.min))
  }
  React.useEffect(() => {
    const qutParam = {
      question_id: data?.postID || 4,
      answer_type: 'employees',
      answer: sliderValue,
      key_attribute: data?.keyAttr,
      sec_data: 0,
    }
    handleChangeQut(qutParam)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sliderValue])

  const [errorLabel, setErrorLabel] = useState(false)
  const handleAfterChange = () => {
    setErrorLabel(true)
  }

  return (
    <div className={`${styles.act_stepsgrid} `}>
      <div>
        <StepComponent heading={data?.title} description={data?.subContent} />
        <div className={`${styles.act_radiogroup} align-items-md-start`}>
          {rcsliderOptions.map((option: any) => (
            <label
              key={option.value}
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
                }}
              />
              {option.label}
            </label>
          ))}
        </div>

        <div className="mt-5 pt-4 pt-md-2">
          <RangeSlider
            min={parseInt(selectedRange.min)}
            max={parseInt(selectedRange.max)}
            value={sliderValue}
            onChange={handleSliderChange}
            onChangeComplete={handleAfterChange}
            unit=""
            step={100}
            // step={selectedRange.min === '10' ? undefined : 100}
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
        <SpeedoMeter
          dataSet={0}
          title={`Size of your company by Employees`}
          errorLabel={errorLabel}
        />
      </div>
    </div>
  )
}

export default Step3
