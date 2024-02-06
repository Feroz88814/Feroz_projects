import React from 'react'
import StepComponent from '../Common/StepComponent'
import RangeSliderComponent from '../Common/RangeSliderComponent'
import dynamic from 'next/dynamic'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
const BarChart = dynamic(() => import('./BarChart'), { ssr: false })
const StepOne = ({ data }: any) => {
  const rcsliderOptions = data?.onboardingOption || []

  const rcOption = rcsliderOptions[0]

  const [sliderValue, setSliderValue] = React.useState<[number, number]>([0, 2])

  const handleSliderChange = (value: number | number[]) => {
    setSliderValue(value as [number, number])
  }

  return (
    <>
      {data ? (
        <div className={`${styles.act_stepsgrid} act-rangesliderinfo`}>
          <div>
            <StepComponent
              heading={data?.title || 'Loading...'}
              description={data?.subContent || 'Loading...'}
            />
            <RangeSliderComponent
              min={rcOption.min}
              max={rcOption.max}
              value={sliderValue}
              onChange={handleSliderChange}
              unit_for_min={rcOption.unit_for_min}
              unit_for_max={rcOption.unit_for_max}
            />
          </div>
          <BarChart value={sliderValue} />
        </div>
      ) : (
        <h1
          style={{ width: 'fit-content' }}
          className="act-textgradient--slide"
        >
          Loading
        </h1>
      )}
    </>
  )
}

export default StepOne
