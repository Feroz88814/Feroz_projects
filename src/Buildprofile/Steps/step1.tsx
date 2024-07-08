import React, { useEffect, useState } from 'react'
import {
  findRange,
  numberTodollars,
  useRemoveBodyBorder,
} from '../../Components/Common/Methods'
import styles from '../../Onboarding/Common/Onboarding.module.scss'

import RangeSlider from '../../Components/Common/rangeInput'
//import { OverlayTrigger, Tooltip } from 'react-bootstrap'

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
  const defaultOption = findRange(defaultValue, rcsliderOptions)
  const [selectedOption, setSelectedOption] = useState(
    defaultOption?.label || rcsliderOptions?.[0].label,
  )

  const [selectedRange, setSelectedRange] = useState(
    defaultOption || rcsliderOptions[0],
  )
  const [sliderValue, setSliderValue] = useState<any>(
    defaultValue || rcsliderOptions[0].min,
  )

  const handleSliderChange = (value: any) => {
    setSliderValue(value)
  }

  const handleOptionClick = (option: any) => {
    setSelectedOption(option.label)
    setSelectedRange(option)
    setSliderValue(option.min as number)
    //setActiveUnit(option.unit_for_min)
  }
  useEffect(() => {
    handleSelectedvalues({ annual_revenue: sliderValue })
  }, [sliderValue])

  useRemoveBodyBorder()
  return (
    <div className='mt-3'>
      <h1 className={`${styles.act_stepsContent_heading} fw-semibold fs-32`}>
        Your company annual revenue is:
      </h1>
      <div
        className={`${styles.act_radiogroup} align-items-md-start col-md-4 mb-4 mb-md-0`}
      >
        <p className={`${styles.act_pick_a_band}`}>
          <span>*</span> Pick a band, then move the slider
        </p>
        {rcsliderOptions.map((option: any) => (
          <>
            {/* <OverlayTrigger
              overlay={(props) => (
                <Tooltip {...props} className="onboardingTooltip">
                  Pick a band, then move the slider
                </Tooltip>
              )}
              delay={{ show: 250, hide: 0 }}
              show={selectedOption === option.label ? true : false}
              defaultShow={selectedOption === option.label ? true : false}
              placement="right"
            > */}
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
            {/* </OverlayTrigger> */}
          </>
        ))}
      </div>
      <div className="form-floating form-group act-bgtransparent mt-5 mb-3 px-3 me-xl-5 pe-xl-5 col-md-10">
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
