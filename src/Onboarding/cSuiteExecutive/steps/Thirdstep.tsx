// pages/onboarding/ceo/Step1.tsx
import React, { useState } from 'react'
import StepComponent from '../../Common/StepComponent'
import SpeedoMeter from '../../../Components/Common/SpeedMeter'
import styles from '../../Common/Onboarding.module.scss'
import RangeSlider from '../../../Components/Common/rangeInput'
import { getRevenueComparisonData } from '../../../pages/api/onboardingSec'

const ThirdStep = (props: any) => {
  const { setIsVideoSmall, data, handleChangeQut, alldata, dollarIcon } = props

  const rcsliderOptions = data?.onboardingOption

  React.useEffect(() => {
    setIsVideoSmall(true)
  }, [])

  const defaultValue = alldata[data.postID]?.answer as number
  const defaultUnit = defaultValue > 1000000000 ? 'Bn' : 'Mn'
  const silderDefault: any =
    defaultUnit === 'Bn' ? defaultValue / 1000000000 : defaultValue / 1000000
  const sliderValuedefault = isNaN(silderDefault)
    ? rcsliderOptions[0].min
    : silderDefault
  const defaultOptions = rcsliderOptions.filter(
    (va: any) => va.unit_for_min === defaultUnit,
  )
  const [selectedOption, setSelectedOption] = useState(
    defaultOptions[0].label || rcsliderOptions[0].label,
  )

  const [selectedRange, setSelectedRange] = useState(
    defaultOptions[0] || rcsliderOptions[0],
  )

  const [sliderValue, setSliderValue] = useState<any>(sliderValuedefault)
  const [activeUnit, setActiveUnit] = useState<any>(
    defaultOptions[0].unit_for_min || rcsliderOptions[0].unit_for_min,
  )

  const handleSliderChange = (value: any) => {
    setSliderValue(value)
  }

  const handleOptionClick = (option: any) => {
    setSelectedOption(option.label)
    setSelectedRange(option)
    setActiveUnit(option.unit_for_min)
    setSliderValue(option.min)
  }
  const getSelectCompany: any = Object.entries(alldata).filter(
    (k: any) =>
      k[1].answer_type === 'cIndustry' || k[1].answer_type === 'industry',
  )?.[0][1]

  const [silderData, setSliderData] = useState<any>(0)

  React.useEffect(() => {
    const convertValue =
      sliderValue + (activeUnit === 'Mn' ? '000000' : '000000000')
    const qutParam = {
      question_id: data?.postID || 2,
      answer_type: 'revenue',
      answer: Number(convertValue),
      key_attribute: data?.keyAttr,
      sec_data: sliderValue,
    }
    handleChangeQut(qutParam)
  }, [sliderValue])

  React.useEffect(() => {
    handleAfterChange(sliderValue)
  }, [activeUnit])
  const [errorLabel, setErrorLabel] = useState(false)
  const handleAfterChange = (value: any) => {
    setErrorLabel(true)
    const convertValue = value + (activeUnit === 'Mn' ? '000000' : '000000000')
    const reqBody = {
      industry: getSelectCompany?.answer,
      revenue: Number(convertValue),
    }
    getRevenueComparisonData(reqBody)
      .then((res: any) => {
        setSliderData(res?.data as number)
      })
      .catch(() => {
        setSliderData(null)
      })
  }
  return (
    <div className={`${styles.act_stepsgrid} act-rangesliderinfo`}>
      <div>
        <StepComponent heading={data?.title} description={data?.subContent} />

        <div className={`${styles.act_radiogroup} align-items-md-start`}>
          {rcsliderOptions.map((option: any) => (
            <label
              key={option.label}
              className={`${styles.act_selectionlabel} act-radiolabel ${
                selectedOption === option.label
                  ? 'act-selectionlabel-checked'
                  : ''
              }`}
            >
              <input
                type="radio"
                name="onboardingOption"
                value={option.label}
                checked={selectedOption === option.label}
                onChange={() => {
                  handleOptionClick(option)
                }}
              />
              {option.label}
            </label>
          ))}
        </div>

        <div className="mt-md-5 pt-2">
          <RangeSlider
            min={parseInt(selectedRange.min)}
            max={selectedRange.max === '1' ? 1000 : parseInt(selectedRange.max)}
            value={sliderValue}
            onChange={handleSliderChange}
            onChangeComplete={handleAfterChange}
            format={'dollars'}
            unit={selectedRange.unit_for_min}
            dollarIcon={dollarIcon}
          />
          <div className="d-flex justify-content-between mt-1">
            <span>
              {dollarIcon}
              {selectedRange.min} {selectedRange.unit_for_min}{' '}
            </span>
            <span>
              {dollarIcon}
              {selectedRange.max} {selectedRange.unit_for_max}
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
      <div className="act-panelcard-highlight">
        <SpeedoMeter
          dataSet={silderData}
          title={`Size of your company by Revenue`}
          errorLabel={errorLabel}
        />
      </div>
    </div>
  )
}

export default ThirdStep
