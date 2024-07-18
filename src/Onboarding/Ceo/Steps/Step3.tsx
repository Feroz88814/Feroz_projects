import React, { useState } from 'react'
import StepComponent from '../../Common/StepComponent'
import SpeedoMeter from '../../../Components/Common/SpeedMeter'
import styles from '../../Common/Onboarding.module.scss'
import RangeSlider from '../../../Components/Common/rangeInput'
import { findRange, formatNumber } from '../../../Components/Common/Methods'
import { getNoofEmployee } from '../../../pages/api/onboardingSec'
//import { OverlayTrigger, Tooltip } from 'react-bootstrap'

const Step3 = ({ data, handleChangeQut, alldata }: any) => {
  const rcsliderOptions1 = data?.onboardingOption
  const rcsliderOptions = rcsliderOptions1?.map((va: any, index: any) => {
    return {
      ...va,
      steps: index === 0 ? 50 : index === 1 ? 100 : index === 2 ? 100 : 100,
    }
  })

  const getSelectCompany: any = Object.entries(alldata).filter(
    (k: any) =>
      k[1].answer_type === 'userType' || k[1].answer_type === 'industry',
  )?.[0][1]

  const fromIndustry: any = localStorage.getItem('industry')
  const industry =
    fromIndustry && fromIndustry !== 'undefined' ? JSON.parse(fromIndustry) : ''
  const currentindustry = industry?.data?.answer || industry?.data[0]?.answer

  const defaultValue = alldata[data.postID]?.answer as number
  const defaultOptions = findRange(defaultValue, rcsliderOptions)

  const [selectedOption, setSelectedOption] = useState(
    defaultOptions?.label || rcsliderOptions[0].label,
  )

  const [selectedRange, setSelectedRange] = useState(
    defaultOptions || rcsliderOptions[0],
  )
  const [sliderValue, setSliderValue] = useState<any>(
    defaultValue || Number(rcsliderOptions[0].min),
  )
  const handleSliderChange = (value: number | number[]) => {
    setSliderValue(value)
  }

  const handleOptionClick = (option: any) => {
    setSelectedOption(option.label)
    setSelectedRange(option)
    setSliderValue(Number(option.min))
  }
  React.useEffect(() => {
    const qutParam = {
      question_id: data?.postID || 4,
      answer_type: 'employees',
      answer: sliderValue,
      key_attribute: data?.keyAttr,
      sec_data: 0,
    }
    handleChangeQut(qutParam)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sliderValue])
  React.useEffect(() => {
    handleAfterChange(sliderValue)
  }, [selectedRange])

  const [errorLabel, setErrorLabel] = useState(false)
  const [silderData, setSliderData] = useState<any>(0)
  const handleAfterChange = (value: any) => {
    setErrorLabel(true)
    const convertValue = value
    const reqBody = {
      industry_grp: currentindustry || getSelectCompany?.answer,
      no_of_emp: Number(convertValue),
    }
    setSliderData(undefined)
    getNoofEmployee(reqBody)
      .then((res: any) => {
        const value = res?.data || 0
        const secRes = value?.replace(/[^0-9\.]+/g, '')
        const setChartVa =
          secRes < 25
            ? 25
            : secRes > 25 && secRes < 75
              ? 75
              : secRes > 75 && secRes <= 100
                ? 100
                : 0
        setSliderData(setChartVa || 0)
      })
      .catch((error: any) => {
        console.log('error', error)
        setSliderData(0)
      })
  }
  return (
    <div className={`${styles.act_stepsgrid} `}>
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
                key={option.value}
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
        {selectedRange.label !== '100000 and above' && (
          <div className="mt-5 pt-4 pt-md-2" style={{ marginRight: '20px' }}>
            <RangeSlider
              min={parseInt(selectedRange.min)}
              max={parseInt(selectedRange.max)}
              value={sliderValue}
              onChange={handleSliderChange}
              onChangeComplete={handleAfterChange}
              unit=""
              step={selectedRange.steps}
            />

            <div className="d-flex justify-content-between mt-1">
              <span>
                {formatNumber(parseInt(selectedRange.min))}{' '}
                {selectedRange.unit_for_min}{' '}
              </span>
              <span>
                {formatNumber(parseInt(selectedRange.max))} {selectedRange.unit}
              </span>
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
          title={`Size of your company by Employees`}
          errorLabel={errorLabel}
        />
      </div>
    </div>
  )
}

export default Step3
