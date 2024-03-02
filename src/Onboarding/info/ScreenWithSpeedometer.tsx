import React, { useState } from 'react'
import StepComponent from '../Common/StepComponent'
import SpeedoMeter from '../../Components/Common/SpeedMeter'
import styles from '../Common/Onboarding.module.scss'
import RangeSlider from '../../Components/Common/rangeInput'
import {
  convertToNumber,
  currencyConverter,
} from '../../Components/Common/Methods'

const ScreenWithSpeedometer = ({
  data,
  handleChangeQut,
  alldata,
  answerType,
}: any) => {
  console.log(data?.onboardingOption[0], 'first')
  const getOptions = data?.onboardingOption[0]
  const rcsliderOptions = {
    ...data?.onboardingOption[0],
    min: convertToNumber(getOptions.min + getOptions.unit_for_min),
    max: convertToNumber(getOptions.max + getOptions.unit_for_max),
  }
  const marks: any = {}
  marks[rcsliderOptions.min] = currencyConverter(rcsliderOptions.min)
  marks[rcsliderOptions.max] = currencyConverter(rcsliderOptions.max)

  const defaultValue = alldata[data.postID]?.answer as number
  const rcOption = rcsliderOptions

  const [sliderValue, setSliderValue] = useState<any>(
    defaultValue || Number(rcOption.min),
  )

  const handleSliderChange = (value: number | number[]) => {
    setSliderValue(value)
  }

  React.useEffect(() => {
    const qutParam = {
      question_id: data?.postID || 5,
      answer_type: answerType,
      answer: Number(sliderValue),
      key_attribute: data?.keyAttr,
      sec_data: Number(sliderValue),
    }
    handleChangeQut && handleChangeQut(qutParam)
  }, [sliderValue])
  const [silderData, setSliderData] = useState()
  const handleAfterChange = () => {
    setSliderData(sliderValue)
  }

  return (
    <div className={`${styles.act_stepsgrid} `}>
      <div>
        <StepComponent heading={data?.title} description={data?.subContent} />
        <div className="mt-md-5 pt-2">
          <RangeSlider
            min={parseInt(rcOption.min)}
            max={parseInt(rcOption.max)}
            value={sliderValue}
            onChange={handleSliderChange}
            onChangeComplete={handleAfterChange}
            unit={rcOption.unit_for_min + 's'}
            format={'dollars'}
            marksValue={marks}
          />

          {/* <div className="d-flex justify-content-between mt-1">
            <span>
              {rcOption.min} {rcOption.unit_for_min}{' '}
            </span>
            <span>
              {rcOption.max} {rcOption.unit_for_max}
            </span>
          </div> */}
          <p
            className="fs-14 mt-3"
            style={{ fontStyle: 'italic', color: 'rgba(50, 50, 50, 0.75)' }}
          >
            Slide to change numbers
          </p>
        </div>
      </div>
      <div className="">
        <SpeedoMeter
          dataSet={silderData}
          title={`Your tenure compared to your peers`}
        />
      </div>
    </div>
  )
}

export default ScreenWithSpeedometer
