import React, { useEffect, useState } from 'react'
import RangeSlider from '../../Components/Common/rangeInput'
import styles from '../../Onboarding/Common/StepComponent/StepsComponent.module.scss'
import { useRemoveBodyBorder } from '../../Components/Common/Methods'

const Step2 = ({ data, handleSelectedvalues, alldata }: any) => {
  const rcsliderOptions = data?.onboardingOption
  console.log('--8--', rcsliderOptions)

  const selectedRange = rcsliderOptions[0]
  const [sliderValue, setSliderValue] = useState<any>(
    alldata?.company_operates_in || selectedRange.min,
  )

  const handleSliderChange = (value: any) => {
    setSliderValue(value)
  }

  const useRemoveBorder = () => {
    useRemoveBodyBorder()
  }
  useEffect(() => {
    handleSelectedvalues({ company_operates_in: sliderValue })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sliderValue])

  useRemoveBorder() // Assuming this hook sets up the body border

  return (
    <div>
      <div>
        <h1 className={`${styles.act_stepsContent_heading} fw-semibold fs-32`}>
          Your company operates in:
        </h1>
        <br />
        <br />

        <div className="orm-floating form-group act-bgtransparent my-3 me-xl-5 pe-xl-5 col-md-10">
          <RangeSlider
            min={parseInt(selectedRange.min)}
            max={selectedRange.max === '1' ? 1000 : parseInt(selectedRange.max)}
            value={sliderValue}
            onChange={handleSliderChange}
            unit=""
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
    </div>
  )
}

export default Step2
