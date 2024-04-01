import React, { useState } from 'react'
import StepComponent from '../../Common/StepComponent'
import SpeedoMeter from '../../../Components/Common/SpeedMeter'
import styles from '../../Common/Onboarding.module.scss'
import RangeSlider from '../../../Components/Common/rangeInput'

const Step4 = ({ data, handleChangeQut, alldata, answerType }: any) => {
  const rcsliderOptions = data?.onboardingOption

  const defaultValue = alldata[data.postID]?.answer as number
  const rcOption = rcsliderOptions[0]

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
      sec_data: 0,
    }
    handleChangeQut && handleChangeQut(qutParam)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sliderValue])

  const [silderData, setSliderData] = useState()
  const [errorLabel, setErrorLabel] = useState(false)
  const handleAfterChange = () => {
    setSliderData(sliderValue)
    setErrorLabel(true)
  }
  console.log(silderData, 'pass to chart..')
  return (
    <div className={`${styles.act_stepsgrid} `}>
      <div>
        <StepComponent heading={data?.title} description={data?.subContent} />
        <div className="mt-5 pt-4 pt-md-2">
          <RangeSlider
            min={parseInt(rcOption.min)}
            max={parseInt(rcOption.max)}
            value={sliderValue}
            onChange={handleSliderChange}
            onChangeComplete={handleAfterChange}
            // unit={rcOption.unit_for_min + 's'}
            unit={
              sliderValue > 1
                ? rcOption.unit_for_min + 's'
                : rcOption.unit_for_min
            }
          />

          <div className="d-flex justify-content-between mt-1">
            <span>
              {rcOption.min} {rcOption.unit_for_min}{' '}
            </span>
            <span>
              {rcOption.max} {rcOption.unit_for_max}s
            </span>
          </div>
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
          dataSet={0}
          title={`Your tenure compared to your peers`}
          errorLabel={errorLabel}
        />
      </div>
    </div>
  )
}

export default Step4
