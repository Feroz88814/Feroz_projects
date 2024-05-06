import React, { useEffect, useState } from 'react'
import StepComponent from '../Common/StepComponent'
import SpeedoMeter from '../../Components/Common/SpeedMeter'
import styles from '../Common/Onboarding.module.scss'
import RangeSlider from '../../Components/Common/rangeInput'
import {
  calculatePercentages,
  convertToNumber,
  currencyConverter,
} from '../../Components/Common/Methods'
import {
  getAnnualStockGrantComparisonData,
  getExecutiveBonusComparisonData,
  getExecutiveSalaryComparisonData,
} from '../../pages/api/onboardingSec'
import { getUserType } from '../../pages/api/onboarding'

const ScreenWithSpeedometer = ({
  data,
  chartHeading,
  handleChangeQut,
  alldata,
  answerType,
  industryName,
  revenue,
  dollarIcon,
}: any) => {
  const getOptions = data?.onboardingOption[0]
  const rcsliderOptions = {
    ...data?.onboardingOption[0],
    min: convertToNumber(getOptions?.min + getOptions.unit_for_min),
    max: convertToNumber(getOptions.max + getOptions.unit_for_max),
  }
  const marks: any = {}
  marks[rcsliderOptions.min] = dollarIcon
    ? dollarIcon + currencyConverter(rcsliderOptions.min)
    : currencyConverter(rcsliderOptions.min)

  marks[rcsliderOptions.max] = dollarIcon
    ? dollarIcon + currencyConverter(rcsliderOptions.max)
    : currencyConverter(rcsliderOptions.max)

  const defaultValue = alldata[data.postID]?.answer as number
  const rcOption = rcsliderOptions

  const [sliderValue, setSliderValue] = useState<any>(
    defaultValue || Number(rcOption.min),
  )

  const handleSliderChange = (value: number | number[]) => {
    setSliderValue(value)
  }
  const getrole: any = Object.values(alldata).filter(
    (value: any) =>
      value?.answer_type === 'cRole' || value?.answer_type === 'myManager',
  )
  const mystring =
    typeof getrole?.[0]?.answer === 'string'
      ? getrole?.[0]?.answer
      : getrole?.[0]?.answer?.[0]
  const getTitle = mystring?.match(/\((.*?)\)/)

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
  const [silderData, setSliderData] = useState<any>()
  const [annualCash, setAnnualCash] = React.useState<any>()
  const [errorLabel, setErrorLabel] = useState(false)

  useEffect(() => {
    handleAfterChange(sliderValue)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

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
    setErrorLabel(true)
    const user = getUserType('user')
    const userType = user?.match(/\((.*?)\)/)?.[1]

    const reqBodyForExecSalaryComp = {
      industry: industryName,
      revenue: revenue,
      designation: userType != 'CEO' ? getTitle?.[1] : userType,
      salary: value,
    }

    const reqBodyForAnnualStockComp = {
      industry: industryName,
      revenue: revenue,
      designation: userType != 'CEO' ? getTitle?.[1] : userType,
      AnnualStockGrandVal: value,
    }

    const reqBodyForExecBonusComp = {
      industry: industryName,
      revenue: revenue,
      designation: userType != 'CEO' ? getTitle?.[1] : userType,
      CashBonusVal: parseInt(annualCash) || 0, // need to relook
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
    } else if (answerType === 'annualvalueofstock') {
      getAnnualStockGrantComparisonData(reqBodyForAnnualStockComp)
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
          if (res === null) {
            setSliderData(0)
            return
          }
          setSliderData(res?.data as number)
        })
        .catch((error: any) => {
          console.log('error', error)
          setSliderData(null)
        })
    }
  }

  return (
    <div className={`${styles.act_stepsgrid} `}>
      <div>
        <StepComponent heading={data?.title} description={data?.subContent} />
        <div className="mt-5 pt-2">
          <RangeSlider
            min={parseInt(rcOption.min)}
            max={parseInt(rcOption.max)}
            value={sliderValue}
            onChange={handleSliderChange}
            onChangeComplete={handleAfterChange}
            unit={rcOption.unit_for_min + 's'}
            format={'dollars'}
            marksValue={marks}
            dollarIcon={dollarIcon}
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
            className="fs-14 mt-5"
            style={{ fontStyle: 'italic', color: 'rgba(50, 50, 50, 0.75)' }}
          >
            Slide to change numbers
          </p>
        </div>
      </div>
      <div className={`${industryName ? 'act-panelcard-highlight' : ''}`}>
        <SpeedoMeter
          dataSet={silderData?.Yours || silderData}
          title={
            chartHeading ? chartHeading : `Your tenure compared to your peers`
          }
          errorLabel={errorLabel}
        />
      </div>
    </div>
  )
}

export default ScreenWithSpeedometer
