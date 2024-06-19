import React, { useState } from 'react'
import StepComponent from '../Common/StepComponent'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import BarGraph from '../../Components/Common/BarGraph'
import RangeSliderComponent from '../Common/RangeSliderComponent'
//import { OverlayTrigger, Tooltip } from 'react-bootstrap'

const EmployeesInCompany = ({
  data,
  setIsVideoSmall,
  handleChangeQut,
  answerType,
  alldata,
}: any) => {
  React.useEffect(() => {
    setIsVideoSmall(true)
  }, [setIsVideoSmall])

  const options = data?.onboardingOption
  const defaultValue = alldata[data.postID]?.answer as number
  const handleOptionClick = (option: any) => {
    setSelectedOption(option.label)
    setSelectedRange(option)
    setSliderValue(option.min)
  }
  const handleSliderChange = (value: number | number[]) => {
    setSliderValue(value)
  }
  const [selectedRange, setSelectedRange] = useState(options[0])

  const [sliderValue, setSliderValue] = useState<any>(0)

  const [silderData, setSliderData] = React.useState(0)
  const handleAfterChange = (value: any) => {
    setSliderData(value)
  }
  console.log('raj', options[0].min)
  React.useEffect(() => {
    const selectedOptions =
      defaultValue <= 100
        ? 0
        : defaultValue > 100 && defaultValue < 1000
          ? 1
          : defaultValue > 1000 && defaultValue < 5000
            ? 2
            : defaultValue > 5000 && defaultValue < 20000
              ? 3
              : 0
    setSelectedOption(options[selectedOptions].label)
    setSelectedRange(options[selectedOptions])
    setSliderValue(
      defaultValue > 1000 ? defaultValue / 1000 : Number(defaultValue),
    )
  }, [])
  const [selectedOption, setSelectedOption] = React.useState(options[0].label)
  React.useEffect(() => {
    const qutParam = {
      question_id: data?.postID || 4,
      answer_type: answerType,
      answer: selectedRange.unit_for_max ? sliderValue * 1000 : sliderValue,
      key_attribute: data?.keyAttr,
      sec_data: sliderValue,
    }
    handleChangeQut(qutParam)
  }, [sliderValue])
  return (
    <div className={styles.act_stepsgrid}>
      <div>
        <StepComponent heading={data?.title} />

        <div className={`${styles.employee_radio} align-items-md-start`}>
          <p className={`${styles.act_pick_a_band}`}>
            <span>*</span> Pick a band, then move the slider
          </p>
          {options.map((option: any) => (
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
                  options.length !== index + 1
                    ? true
                    : false
                }
                defaultShow={
                  selectedOption === option.label &&
                  options.length !== index + 1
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
                  onChange={() => handleOptionClick(option)}
                />
                {option.label}
              </label>
              {/* </OverlayTrigger> */}
            </>
          ))}
          <RangeSliderComponent
            min={selectedRange.min}
            max={selectedRange.max}
            value={sliderValue}
            onChange={handleSliderChange}
            onChangeComplete={handleAfterChange}
            unit_for_min={selectedRange.unit_for_min}
            unit_for_max={selectedRange.unit_for_max}
          />
        </div>
      </div>
      <BarGraph
        value={silderData}
        min={selectedRange.min}
        max={selectedRange.max}
        heading="Team Size"
        units={selectedRange.unit_for_min}
      />
    </div>
  )
}

export default EmployeesInCompany
