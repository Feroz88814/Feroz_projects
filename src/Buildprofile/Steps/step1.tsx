import React, { useEffect, useState } from 'react'
import {
  numberTodollars,
  useRemoveBodyBorder,
} from '../../Components/Common/Methods'
import styles from '../../Onboarding/Common/Onboarding.module.scss'

import RangeSlider from '../../Components/Common/rangeInput'

const Step1 = ({ data, handleSelectedvalues, alldata }: any) => {
  const convertDollars = (dollars: any, unit: any) => {
    if (unit === 'K') {
      return dollars * 1000
    } else if (unit === 'Mn') {
      return dollars * 1000000
    } else if (unit === 'Bn') {
      return dollars * 1000000000
    } else if (unit === '') {
      return dollars
    }
  }

  const rcsliderOptions1 = data?.onboardingOption
  const rcsliderOptions = rcsliderOptions1?.map((va: any, index: any) => {
    return {
      ...va,
      min: convertDollars(va?.min, va?.unit_for_min),
      max: convertDollars(va?.max, va?.unit_for_max),
      steps: index === 0 ? 10 : index === 1 ? 100 : 100,
    }
  })
  const defaultValue = alldata?.annual_revenue as number
  const defaultUnit = defaultValue > 1000000000 ? 'Bn' : 'Mn'
  const silderDefault: any =
    defaultUnit === 'Bn' ? defaultValue / 1000000000 : defaultValue / 1000000
  const sliderValuedefault = isNaN(silderDefault)
    ? rcsliderOptions?.[0]?.min
    : silderDefault
  const defaultOptions = rcsliderOptions.filter(
    (va: any) => va.unit_for_min === defaultUnit,
  )
  const [selectedOption, setSelectedOption] = useState(
    defaultOptions[0].label || rcsliderOptions[0].label,
  )

  const [selectedRange, setSelectedRange] = useState(
    defaultOptions[0] || rcsliderOptions[0],
  )
  const [sliderValue, setSliderValue] = useState<any>(sliderValuedefault)
  const [activeUnit, setActiveUnit] = useState<any>(
    defaultOptions[0].unit_for_min || rcsliderOptions[0].unit_for_min,
  )
  const handleSliderChange = (value: any) => {
    setSliderValue(value)
  }

  const handleOptionClick = (option: any) => {
    setSelectedOption(option.label)
    setSelectedRange(option)
    setSliderValue(option.min as number)
    setActiveUnit(option.unit_for_min)
  }
  useEffect(() => {
    const convertValue =
      sliderValue + (activeUnit === 'Mn' ? '000000' : '000000000')
    handleSelectedvalues({ annual_revenue: convertValue })
  }, [sliderValue])

  useRemoveBodyBorder()
  return (
    <div>
      <h1 className={`${styles.act_stepsContent_heading} fw-semibold fs-32`}>
        Your company annual revenue is:
      </h1>
      <div
        className={`${styles.act_radiogroup} align-items-md-start col-md-4 mb-4 mb-md-0`}
      >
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
                //setSliderValue(1 as any)
              }}
            />
            {option.label}
          </label>
        ))}
      </div>
      <div className="form-floating form-group act-bgtransparent mt-5 mb-3 px-2 me-xl-5 pe-xl-5 col-md-10">
        <RangeSlider
          min={parseInt(selectedRange.min)}
          max={selectedRange.max === '1' ? 1000 : parseInt(selectedRange.max)}
          value={sliderValue}
          onChange={handleSliderChange}
          unit={selectedRange.unit_for_min}
          format={'dollars'}
          dollarIcon={'$'}
          step={convertDollars(selectedRange.steps, 'Mn')}
        />
        <div className="d-flex justify-content-between mt-1">
          <span>
            {parseInt(numberTodollars(selectedRange.min))}{' '}
            {selectedRange.unit_for_min}{' '}
          </span>
          <span>
            {parseInt(numberTodollars(selectedRange.max))}{' '}
            {selectedRange.unit_for_max}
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
  )
}

export default Step1
