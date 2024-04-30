import React, { useEffect, useState } from 'react'
import styles from '../../Onboarding/Common/StepComponent/StepsComponent.module.scss'
import RangeSlider from '../../Components/Common/rangeInput'
import { useRemoveBodyBorder } from '../../Components/Common/Methods'
const Step7 = ({ data, handleSelectedvalues }: any) => {
  const rcsliderOptions = {
    ...data?.onboardingOption[0],
    max: (data?.onboardingOption[0].max as number) * 1000000,
  }
  const selectedRange = rcsliderOptions
  console.log('--11--', data)
  const [sliderValue, setSliderValue] = useState<any>()

  const handleSliderChange = (value: any) => {
    console.log('--15--', value)
    setSliderValue(value)
  }
  useEffect(() => {
    handleSelectedvalues({ net_income: sliderValue })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sliderValue])

  useRemoveBodyBorder()

  return (
    <div>
      <>
        <div>
          <h1
            className={`${styles.act_stepsContent_heading} fw-semibold fs-32`}
          >
            What is the Net Income of your <br /> company?
          </h1>
          <br />
          <br />

          <div className="orm-floating form-group act-bgtransparent my-3 me-xl-5 pe-xl-5 col-md-10">
            <RangeSlider
              min={parseInt(selectedRange.min)}
              max={parseInt(selectedRange.max)}
              value={sliderValue}
              dollarIcon="$"
              format={'number'}
              onChange={handleSliderChange}
              unit={selectedRange.unit_for_min}
            />
            <div className="d-flex justify-content-between mt-1">
              <span>
                {selectedRange.unit_for_min ? selectedRange.unit_for_min : '$'}
                {selectedRange.min}
              </span>
              <span>
                {selectedRange.unit_for_max ? selectedRange.unit_for_max : '$'}
                {selectedRange.max} and above
              </span>
            </div>
            <p
              className="fs-14 mt-3"
              style={{
                fontStyle: 'italic',
                color: 'rgba(50, 50, 50, 0.75)',
              }}
            >
              Slide to change value
            </p>
          </div>
        </div>
      </>
    </div>
  )
}

export default Step7
