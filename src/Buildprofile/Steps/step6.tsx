import React, { useEffect, useState } from 'react'
import styles from '../../Onboarding/Common/StepComponent/StepsComponent.module.scss'
import RangeSlider from '../../Components/Common/rangeInput'
import { useRemoveBodyBorder } from '../../Components/Common/Methods'
const Step6 = ({ data, handleSelectedvalues, alldata }: any) => {
  useRemoveBodyBorder()
  const rcsliderOptions = data?.onboardingOption
  const selectedRange = rcsliderOptions[0]
  const [sliderValue, setSliderValue] = useState<any>(
    alldata?.revenue_growth || selectedRange.min,
  )

  const handleSliderChange = (value: any) => {
    setSliderValue(value)
  }
  useEffect(() => {
    handleSelectedvalues({ revenue_growth: sliderValue })
  }, [sliderValue])

  return (
    <div className="mt-3">
      <>
        <div>
          <h1
            className={`${styles.act_stepsContent_heading} fw-semibold fs-32`}
          >
            What is the Revenue Growth (CAGR) of
            <br /> your company for the past 3 years?
          </h1>
          <br />
          <br />

          <div className="orm-floating form-group act-bgtransparent my-3 me-xl-5 pe-xl-5 px-3 col-md-10">
            <RangeSlider
              min={parseInt(selectedRange.min)}
              max={parseInt(selectedRange.max)}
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
              Slide to change %
            </p>
          </div>
        </div>
      </>
    </div>
  )
}

export default Step6
