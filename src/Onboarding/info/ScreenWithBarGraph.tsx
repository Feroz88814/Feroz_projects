import React from 'react'
import StepComponent from '../Common/StepComponent'
import RangeSliderComponent from '../Common/RangeSliderComponent'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import BarGraph from '../../Components/Common/BarGraph'

const ScreenWithBarGraph = ({ data, chartHeading, setIsVideoSmall }: any) => {
  const rcsliderOptions = data?.onboardingOption || []

  const rcOption = rcsliderOptions[0]

  const [sliderValue, setSliderValue] = React.useState<any>(0)

  const handleSliderChange = (value: number | number[]) => {
    setSliderValue(value as [number, number])
  }

  React.useEffect(() => {
    setIsVideoSmall(true)
  }, [setIsVideoSmall])

  return (
    <>
      {data ? (
        <div className={`${styles.act_stepsgrid} act-rangesliderinfo`}>
          <div>
            <StepComponent
              heading={data?.title}
              description={data?.subContent}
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
          <BarGraph
            value={sliderValue}
            min={rcOption.min}
            max={rcOption.max}
            heading={chartHeading}
          />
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

export default ScreenWithBarGraph
