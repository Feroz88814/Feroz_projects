import React, { useState, useEffect } from 'react'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import RangeSlider from '../../Components/Common/rangeInput'
import styles2 from '../../Onboarding/Common/StepComponent/StepsComponent.module.scss'
const Step4 = () => {
  const data = [
    {
      acf_fc_layout: 'range_buttons',
      min: '10',
      unit_for_min: '',
      max: '100000',
      unit_for_max: '',
      label: '10 to 100000',
    },
    {
      acf_fc_layout: 'range_buttons',
      min: '10000',
      unit_for_min: '',
      max: '500000',
      unit_for_max: '',
      label: 'Above 100,000 to Above 500,000',
    },
  ]

  const rcsliderOptions = data

  const [selectedOption, setSelectedOption] = useState(rcsliderOptions[0].label)

  const [selectedRange, setSelectedRange] = useState(rcsliderOptions[0])

  const [sliderValue, setSliderValue] = useState<[number, number]>([0, 100])

  const handleSliderChange = (value: number | number[]) => {
    setSliderValue(value as [number, number])
  }

  const handleOptionClick = (option: any) => {
    setSelectedOption(option.label)
    setSelectedRange(option)
  }

  useEffect(() => {
    const body = document.body
    if (body) {
      body.classList.add('removeframeborder')
      return () => {
        body.classList.remove('removeframeborder')
      }
    }
  }, [])

  return (
    <div>
      <>
        <div>
          <h1
            className={`${styles2.act_stepsContent_heading} fw-semibold fs-32`}
          >
            Number of employees in your <br /> company:
          </h1>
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
          <div className="orm-floating form-group act-bgtransparent my-3 me-xl-5 pe-xl-5 col-md-10">
            <RangeSlider
              min={parseInt(selectedRange.min)}
              max={
                selectedRange.max === '1' ? 1000 : parseInt(selectedRange.max)
              }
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
              style={{
                fontStyle: 'italic',
                color: 'rgba(50, 50, 50, 0.75)',
              }}
            >
              Slide to change numbers
            </p>
          </div>
        </div>
      </>
    </div>
  )
}

export default Step4
