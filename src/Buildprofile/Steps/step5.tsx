import React, { useState, useEffect } from 'react'
import RangeSlider from '../../Components/Common/rangeInput'
import styles from '../../Onboarding/Common/StepComponent/StepsComponent.module.scss'
const Step5 = () => {
  const data = [
    {
      acf_fc_layout: 'range_buttons',
      min: '1',
      unit_for_min: 'employee',
      max: '25',
      unit_for_max: 'employees',
      label: '1 employee to 25 employees',
    },
  ]

  const rcsliderOptions = data

  const [selectedRange, setSelectedRange] = useState(rcsliderOptions[0])
  console.log(setSelectedRange)
  const [sliderValue, setSliderValue] = useState<[number, number]>([0, 100])

  const handleSliderChange = (value: number | number[]) => {
    setSliderValue(value as [number, number])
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
            className={`${styles.act_stepsContent_heading} fw-semibold fs-32`}
          >
            Number of employees reporting to the <br /> CEO (C-Suite):
          </h1>
          <br />
          <br />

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

export default Step5
