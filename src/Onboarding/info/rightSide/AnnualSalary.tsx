import React, { useState } from 'react'
import StepComponent from '../../Common/StepComponent'
import SpeedoMeter from '../../../Components/Common/SpeedMeter'
import styles from '../../Common/Onboarding.module.scss'
import RangeSlider from '../../../Components/Common/rangeInput'
import {
  calculatePercentages,
  findRange,
  numberTodollars,
} from '../../../Components/Common/Methods'
import {
  getAnnualStockGrantComparisonData,
  getExecutiveBonusComparisonData,
  getExecutiveSalaryComparisonData,
} from '../../../pages/api/onboardingSec'
import { getUserType } from '../../../pages/api/onboarding'
//import { OverlayTrigger, Tooltip } from 'react-bootstrap'

const AnnualSalary = ({
  data,
  chartHeading,
  handleChangeQut,
  alldata,
  answerType,
  industryName,
  revenue,
  subheading,
}: any) => {
  const convertDollars = (dollars: any, unit: any) => {
    if (unit === 'K') {
      return dollars * 1000
    } else if (unit === 'Mn') {
      return dollars * 1000000
    } else if (unit === 'Bn') {
      return dollars * 1000000000
    } else if (unit === '') {
      return dollars
    }
  }
  const rcsliderOptions1 = data?.onboardingOption
  const rcsliderOptions = rcsliderOptions1?.map((va: any, index: any) => {
    if (answerType === 'targetBonus') {
      return {
        ...va,
        min: convertDollars(va?.min, va?.unit_for_min),
        max: convertDollars(va?.max, va?.unit_for_max),
        steps: index === 0 || index === 1 ? 5 : 50,
      }
    } else if (answerType === 'annualvalueofstock') {
      return {
        ...va,
        min: convertDollars(va?.min, va?.unit_for_min),
        max: convertDollars(va?.max, va?.unit_for_max),
        steps: index === 0 || index === 1 ? 5 : index === 2 ? 50 : 500,
      }
    } else {
      return {
        ...va,
        min: convertDollars(va?.min, va?.unit_for_min),
        max: convertDollars(va?.max, va?.unit_for_max),
        steps: index === 0 ? 5 : 50,
      }
    }
  })
  const defaultValue = alldata[data.postID]?.answer as number
  const defaultOptions = findRange(defaultValue, rcsliderOptions)

  const [selectedOption, setSelectedOption] = useState(
    defaultOptions?.label || rcsliderOptions[0].label,
  )

  const [sliderValue, setSliderValue] = useState<any>(
    defaultValue || rcsliderOptions[0].min,
  )

  const [selectedRange, setSelectedRange] = useState(
    defaultOptions || rcsliderOptions[0],
  )
  const getrole: any = Object.values(alldata).filter(
    (value: any) =>
      value?.answer_type === 'cRole' || value?.answer_type === 'myManager',
  )
  const mystring =
    typeof getrole?.[0]?.answer === 'string'
      ? getrole?.[0]?.answer
      : getrole?.[0]?.answer?.[0]
  const getTitle = mystring?.match(/\((.*?)\)/)

  const handleSliderChange = (value: any) => {
    setSliderValue(value)
    setErrorLabel(true)
  }

  const handleOptionClick = (option: any) => {
    setSelectedOption(option.label)
    setSelectedRange(option)
    setSliderValue(option.min)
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sliderValue])

  const [errorLabel, setErrorLabel] = useState(false)
  const [silderData, setSliderData] = useState<any>()
  const [annualCash, setAnnualCash] = React.useState<any>()
  React.useEffect(() => {
    if (answerType === 'targetBonus') {
      const test: any = Object.values(alldata).filter((itm: any) => {
        if (itm.answer_type === 'annualbasesalary') {
          return itm
        }
      })
      const cashBonus = calculatePercentages(test[0]?.answer, sliderValue)
      setAnnualCash(cashBonus)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sliderValue])

  const handleAfterChange = (value: any) => {
    setSliderData(value)
    const user = getUserType('user')
    const userType = user?.match(/\((.*?)\)/)?.[1]
    const reqBodyForExecSalaryComp = {
      industry: industryName,
      revenue: revenue,
      designation: user != 'CEO' ? userType || getTitle?.[1] : user,
      salary: value,
    }
    const reqBodyForExecBonusComp = {
      industry: industryName,
      revenue: revenue,
      designation: user != 'CEO' ? userType || getTitle?.[1] : user,
      CashBonusVal: parseInt(annualCash) || 0, // need to relook
    }
    const reqBodyForAnnualStockComp = {
      industry: industryName,
      revenue: revenue,
      designation: user != 'CEO' ? userType || getTitle?.[1] : user,
      AnnualStockGrandVal: value,
    }

    if (answerType === 'annualbasesalary') {
      getExecutiveSalaryComparisonData(reqBodyForExecSalaryComp)
        .then((res: any) => {
          setSliderData(res?.data)
        })
        .catch((error: any) => {
          console.log('error', error)
          setSliderData(null)
        })
    } else if (answerType === 'targetBonus') {
      const reqBody = {
        ...reqBodyForExecBonusComp,
        CashBonusVal: value,
      }

      getExecutiveBonusComparisonData(reqBody)
        .then((res: any) => {
          if (res === null || res === 0) {
            setSliderData({ Yours: 0 })
            return
          }
          setSliderData(res?.data as number)
        })
        .catch((error: any) => {
          console.log('error', error)
          setSliderData(null)
        })
    } else if (answerType === 'annualvalueofstock') {
      getAnnualStockGrantComparisonData(reqBodyForAnnualStockComp)
        .then((res: any) => {
          setSliderData(res?.data)
        })
        .catch((error: any) => {
          console.log('error', error)
          setSliderData(null)
        })
    }
  }

  React.useEffect(() => {
    handleAfterChange(sliderValue)
  }, [selectedRange])

  return (
    <div className={`${styles.act_stepsgrid} `}>
      <div>
        <StepComponent
          heading={data?.title}
          description={subheading ? subheading : data?.subContent}
        />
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
                show={selectedOption === option.label ? true : false}
                defaultShow={selectedOption === option.label ? true : false}
                placement="right"
              > */}
              <label
                className={`${styles.act_selectionlabel} act-radiolabel ${
                  selectedOption === option.label
                    ? 'act-selectionlabel-checked'
                    : ''
                }`}
                key={option.value}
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

        <div className="mt-5 pt-4 pt-md-2">
          <RangeSlider
            min={parseInt(selectedRange.min)}
            max={parseInt(selectedRange.max)}
            value={sliderValue}
            onChange={handleSliderChange}
            onChangeComplete={handleAfterChange}
            unit=""
            format={'dollars'}
            // dollarIcon={dollarIcon}
            step={convertDollars(selectedRange.steps, 'K')}
          />

          <div className="d-flex justify-content-between mt-1">
            <span>
              {parseInt(numberTodollars(selectedRange.min))}{' '}
              {selectedRange.unit_for_min}{' '}
            </span>
            <span>
              {parseInt(numberTodollars(selectedRange.max))}{' '}
              {selectedRange.unit_for_max}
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
      <div className={`${industryName ? 'act-panelcard-highlight' : ''}`}>
        <SpeedoMeter
          dataSet={silderData?.Yours || 0}
          title={
            chartHeading ? chartHeading : `Your tenure compared to your peers`
          }
          errorLabel={errorLabel}
        />
      </div>
    </div>
  )
}
export default AnnualSalary
