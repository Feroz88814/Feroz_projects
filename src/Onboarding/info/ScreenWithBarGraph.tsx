import React from 'react'
import StepComponent from '../Common/StepComponent'
import RangeSliderComponent from '../Common/RangeSliderComponent'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import BarGraph from '../../Components/Common/BarGraph'
import {
  calculatePercentages,
  currencyConverter,
} from '../../Components/Common/Methods'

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

  const [sliderValue, setSliderValue] = React.useState<any>(
    defaultValue || rcOption?.min,
  )
  const [annualCash, setAnnualCash] = React.useState<any>()
  React.useEffect(() => {
    if (answerType === 'targetBonus') {
      const test: any = Object.values(alldata).filter((itm: any) => {
        if (itm.answer_type === 'annualbasesalary') {
          return itm
        }
      })
      const cashBonus = calculatePercentages(test[0].answer, sliderValue)
      setAnnualCash(cashBonus)
    }
  }, [sliderValue])

  const handleSliderChange = (value: number | number[]) => {
    setSliderValue(value)
  }

  React.useEffect(() => {
    setIsVideoSmall(true)
  }, [setIsVideoSmall])
  React.useEffect(() => {
    if (data?.postID) {
      const qutParam = {
        question_id: data?.postID,
        answer_type: answerType,
        answer: Number(sliderValue),
        key_attribute: data?.keyAttr,
        sec_data: Number(sliderValue),
      }
      handleChangeQut && handleChangeQut(qutParam)
    }
  }, [sliderValue, data?.postID])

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
            {answerType === 'targetBonus' && (
              <div className="mt-3">
                <div className="text-primary">
                  Your cash bonus is approx
                  <button
                    type="button"
                    className="btn m-2 bg-white btn-outline-primary disabled"
                  >
                    {annualCash && currencyConverter(annualCash)}
                  </button>
                </div>
              </div>
            )}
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
