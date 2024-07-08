import React, { useEffect, useState } from 'react'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import RangeSlider from '../../Components/Common/rangeInput'
import styles2 from '../../Onboarding/Common/StepComponent/StepsComponent.module.scss'
import { useRemoveBodyBorder } from '../../Components/Common/Methods'
//import { OverlayTrigger, Tooltip } from 'react-bootstrap'
const Step4 = ({ data, handleSelectedvalues, alldata }: any) => {
  useRemoveBodyBorder()

  const rcsliderOptions = data?.onboardingOption
  const defaultValue = alldata?.employee_count as number

  const sliderValuedefault = defaultValue
    ? defaultValue
    : rcsliderOptions[0]?.min

  const [selectedOption, setSelectedOption] = useState(rcsliderOptions[0].label)

  const [selectedRange, setSelectedRange] = useState(rcsliderOptions[0])
  const [sliderValue, setSliderValue] = useState<any>(sliderValuedefault)

  const handleSliderChange = (value: any) => {
    setSliderValue(value)
  }

  const handleOptionClick = (option: any) => {
    setSelectedOption(option.label)
    setSelectedRange(option)
    setSliderValue(option.min as number)
  }
  useEffect(() => {
    handleSelectedvalues({ employee_count: sliderValue })
  }, [sliderValue])

  return (
    <div className='mt-3'>
      <>
        <div>
          <h1
            className={`${styles2.act_stepsContent_heading} fw-semibold fs-32`}
          >
            Number of employees in your <br /> company:
          </h1>
          <div className={`${styles.act_radiogroup} align-items-md-start mb-4`}>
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
                    }}
                  />
                  {option.label}
                </label>
                {/* </OverlayTrigger> */}
              </>
            ))}
          </div>
          <div className="form-group act-bgtransparent py-5 pe-xl-5 col-md-9 px-2">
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
