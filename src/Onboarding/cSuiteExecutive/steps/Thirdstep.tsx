// pages/onboarding/ceo/Step1.tsx
import React, { useState } from 'react'
import StepComponent from '../../Common/StepComponent'
import SpeedoMeter from '../../../Components/Common/SpeedMeter'
import styles from '../../Common/Onboarding.module.scss'
import RangeSlider from '../../../Components/Common/rangeInput'
import { getRevenueComparisonData } from '../../../pages/api/onboardingSec'
import { numberTodollars } from '../../../Components/Common/Methods'
//import { OverlayTrigger, Tooltip } from 'react-bootstrap'

const ThirdStep = (props: any) => {
  const { setIsVideoSmall, data, handleChangeQut, alldata, dollarIcon } = props

  const convertDollars = (dollars: any, unit: any) => {
    if (unit === 'Mn') {
      return dollars * 1000000
    } else if (unit === 'Bn') {
      return dollars * 1000000000
    }
  }
  const findRange = (number: any) => {
    for (let i = 0; i < rcsliderOptions.length; i++) {
      const range = rcsliderOptions[i]
      const minValue = range.min
      const maxValue = range.max || Infinity // If max is not specified, set it to Infinity
      if (number >= minValue && number < maxValue) {
        return range
      }
    }
  }

  const rcsliderOptions1 = data?.onboardingOption
  const rcsliderOptions = rcsliderOptions1?.map((va: any, index: any) => {
    return {
      ...va,
      min: convertDollars(va?.min, va?.unit_for_min),
      max: convertDollars(va?.max, va?.unit_for_max),
      steps: index === 0 ? 5 : index === 1 ? 10 : index === 2 ? 100 : 100,
    }
  })
  const reDefault = rcsliderOptions[0]

  React.useEffect(() => {
    setIsVideoSmall(true)
  }, [])
  const defaultValue = alldata[data.postID]?.answer as number
  const silderDefault = defaultValue
  const sliderValuedefault = isNaN(silderDefault)
    ? reDefault.min
    : silderDefault
  const defaultOptions = findRange(defaultValue)

  const [selectedOption, setSelectedOption] = useState(
    defaultOptions?.label || reDefault.label,
  )

  const [selectedRange, setSelectedRange] = useState(
    defaultOptions || reDefault,
  )

  const [sliderValue, setSliderValue] = useState<any>(sliderValuedefault)
  const [activeUnit, setActiveUnit] = useState<any>(
    defaultOptions?.unit_for_min || reDefault.unit_for_min,
  )
  const handleSliderChange = (value: number | number[]) => {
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
  const fromIndustry: any = localStorage.getItem('industry')
  const industry =
    fromIndustry && fromIndustry !== 'undefined' ? JSON.parse(fromIndustry) : ''
  const currentindustry = industry?.data?.answer || industry?.data[0]?.answer
  const [silderData, setSliderData] = useState<any>(0)
  React.useEffect(() => {
    const convertValue = sliderValue
    const qutParam = {
      question_id: data?.postID || 2,
      answer_type: 'revenue',
      answer: Number(convertValue),
      key_attribute: data?.keyAttr,
      sec_data: silderData || sliderValue,
    }
    handleChangeQut(qutParam)
  }, [sliderValue])

  React.useEffect(() => {
    handleAfterChange(sliderValue)
  }, [activeUnit, selectedRange])

  const [errorLabel, setErrorLabel] = useState(false)
  const handleAfterChange = (value: any) => {
    setErrorLabel(true)
    const convertValue = value
    const reqBody = {
      industry: currentindustry || getSelectCompany?.answer,
      revenue: Number(convertValue),
    }
    setSliderData(undefined)
    getRevenueComparisonData(reqBody)
      .then((res: any) => {
        setSliderData(res?.data as number)
      })
      .catch(() => {
        setSliderData('')
      })
  }
  return (
    <div className={`${styles.act_stepsgrid} act-rangesliderinfo`}>
      <div>
        <StepComponent heading={data?.title} description={data?.subContent} />

        <div className={`${styles.act_radiogroup} align-items-md-start`}>
          <p className={`${styles.act_pick_a_band}`}>
            <span>*</span> Pick a band, then move the slider
          </p>
          {rcsliderOptions.map((option: any) => (
            <>
              {/* <OverlayTrigger
                overlay={(props) => (
                  <Tooltip {...props} className="onboardingTooltip">
                    Pick a band, then move the slider
                  </Tooltip>
                )}
                delay={{ show: 250, hide: 0 }}
                show={
                  selectedOption === option.label &&
                  rcsliderOptions.length !== index + 1
                    ? true
                    : false
                }
                defaultShow={
                  selectedOption === option.label &&
                  rcsliderOptions.length !== index + 1
                    ? true
                    : false
                }
                placement="right"
              > */}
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
              {/* </OverlayTrigger> */}
            </>
          ))}
        </div>

        {selectedRange.label !== 'Above $100 Bn' && (
          <div className="mt-5 pt-4 pt-md-2" style={{ marginRight: '20px' }}>
            <RangeSlider
              min={parseInt(selectedRange.min)}
              max={parseInt(selectedRange.max)}
              value={sliderValue}
              onChange={handleSliderChange}
              onChangeComplete={handleAfterChange}
              format={'dollars'}
              unit={''}
              step={convertDollars(selectedRange.steps, 'Mn')}
              dollarIcon={dollarIcon}
            />
            <div className="d-flex justify-content-between mt-1">
              <span>{numberTodollars(selectedRange.min)}</span>
              <span>{numberTodollars(selectedRange.max)}</span>
            </div>
            <p
              className="fs-14 mt-3"
              style={{ fontStyle: 'italic', color: 'rgba(50, 50, 50, 0.75)' }}
            >
              Slide to change numbers
            </p>
          </div>
        )}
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
