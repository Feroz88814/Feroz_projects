import React from 'react'
import StepComponent from '../Common/StepComponent'
import RangeSliderComponent from '../Common/RangeSliderComponent'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import BarGraph from '../../Components/Common/BarGraph'

const ScreenWithBarGraph = ({
  data,
  chartHeading,
  setIsVideoSmall,
  handleChangeQut,
  answerType,
  alldata,
}: any) => {
  const rcsliderOptions = data?.onboardingOption || []

  const rcOption = rcsliderOptions[0]
  const defaultValue = alldata && (alldata[data?.postID]?.answer as number)

  const [sliderValue, setSliderValue] = React.useState<any>(defaultValue || 0)

  const handleSliderChange = (value: number | number[]) => {
    setSliderValue(value)
  }

  React.useEffect(() => {
    setIsVideoSmall(true)
  }, [setIsVideoSmall])

  React.useEffect(() => {
    const qutParam = {
      question_id: data?.postID || 1,
      answer_type: answerType || 'revenueGrowth' + data?.postID,
      answer: Number(sliderValue),
      key_attribute: data?.keyAttr,
      sec_data: Number(sliderValue),
    }
    handleChangeQut && handleChangeQut(qutParam)
  }, [sliderValue])

  const [silderData, setSliderData] = React.useState(0)
  const handleAfterChange = () => {
    setSliderData(sliderValue)
  }

  return (
    <>
      {data ? (
        <div className={`${styles.act_stepsgrid} `}>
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
              onChangeComplete={handleAfterChange}
              unit_for_min={rcOption.unit_for_min}
              unit_for_max={rcOption.unit_for_max}
            />
          </div>
          <BarGraph
            value={silderData}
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
