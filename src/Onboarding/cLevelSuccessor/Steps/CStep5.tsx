// pages/onboarding/ceo/Step1.tsx
import React, { useState } from 'react'
import StepComponent from '../../Common/StepComponent'
import SpeedoMeter from '../../../Components/Common/SpeedMeter'
import styles from '../../Common/Onboarding.module.scss'
import RangeSlider from '../../../Components/Common/rangeInput'
import { VideoTypeProps } from '../../../Components/Common/commonTypes'

const rcsliderOptions = [
  {
    id: 1,
    min: 1,
    max: 20,
    unit: 'yr',
  },
]

const CStep5 = (props: VideoTypeProps) => {
  const { setIsVideoSmall } = props
  React.useEffect(() => {
    setIsVideoSmall(true)
  }, [setIsVideoSmall])

  const heading = 'I have been in my role for:'

  const rcOption  = (rcsliderOptions[0])
  const [sliderValue, setSliderValue] = useState<[number, number]>([0, 2])

  const handleSliderChange = (value: number | number[]) => {
    setSliderValue(value as [number, number])
  }

  return (
    <div className={`${styles.act_stepsgrid} act-rangesliderinfo`}>
      <div>
        <StepComponent heading={heading} />
        <div className="mt-5 pt-3 pt-md-2">
          <RangeSlider
            min={rcOption.min}
            max={rcOption.max}
            value={sliderValue}
            onChange={handleSliderChange}
            unit={rcOption.unit}
          />
          {/* marks */}
          <div className="d-flex justify-content-between mt-1">
            <span>
              {rcOption.min} {rcOption.unit}{' '}
            </span>
            <span>
              {rcOption.max} {rcOption.unit}
            </span>
          </div>
          <p className='fs-14 mt-3' style={{fontStyle: 'italic', color: 'rgba(50, 50, 50, 0.75)'}}>Slide to change numbers</p>
        </div>
      </div>
      <div className="">
        <SpeedoMeter />
      </div>
    </div>
  )
}

export default CStep5;
