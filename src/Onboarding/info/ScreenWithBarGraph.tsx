import React from 'react'
import StepComponent from '../Common/StepComponent'
import RangeSliderComponent from '../Common/RangeSliderComponent'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import BarGraph from '../../Components/Common/BarGraph'
import {
  getEBITAShare,
  getEPSGrowthData,
  getGrossMarginValue,
  getRevenueGrowthData,
} from '../../pages/api/onboardingSec'

const ScreenWithBarGraph = ({
  data,
  chartHeading,
  setIsVideoSmall,
  handleChangeQut,
  answerType,
  alldata,
  industryName,
}: any) => {
  const rcsliderOptions = data?.onboardingOption || []
  const rcOption = rcsliderOptions[0]
  const defaultValue = alldata && (alldata[data?.postID]?.answer as number)
  const [silderData, setSliderData] = React.useState<any>(0)

  const [sliderValue, setSliderValue] = React.useState<any>(
    defaultValue || rcOption?.min,
  )
  // const [annualCash, setAnnualCash] = React.useState<any>()
  const [errorLabel, setErrorLabel] = React.useState(false)

  const handleSliderChange = (value: number | number[]) => {
    setSliderValue(value)
    setErrorLabel(true)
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
        sec_data: silderData,
      }
      handleChangeQut && handleChangeQut(qutParam)
    }
  }, [sliderValue, data?.postID, silderData])

  React.useEffect(() => {
    handleAfterChange(sliderValue)
  }, [])

  // const getrole: any = Object.values(alldata).filter(
  //   (value: any) =>
  //     value?.answer_type === 'cRole' || value?.answer_type === 'myManager',
  // )
  // const mystring = getrole?.[0]?.answer
  // const getTitle = mystring?.match(/\((.*?)\)/)

  const handleAfterChange = (value: any) => {
    const reqBodyforGrowthData = {
      industry: industryName,
      revenueGrowthprct: value,
    }

    const reqBodyForMarginValue = {
      industry: industryName,
      grossMarginPercent: value,
    }

    const reqBodyForEpsGrowthData = {
      industry: industryName,
      epsGrowthprct: value,
    }
    const reqBodyForEBITAData = {
      industry: industryName,
      EBITASharePercent: value,
    }

    if (answerType === 'revenueGrowth') {
      setSliderData(undefined)
      getRevenueGrowthData(reqBodyforGrowthData)
        .then((res: any) => {
          setSliderData(res?.data as number)
        })
        .catch((error: any) => {
          console.log('error', error)
          setSliderData(null)
        })
    } else if (answerType === 'grossMargin') {
      setSliderData(undefined)
      getGrossMarginValue(reqBodyForMarginValue)
        .then((res: any) => {
          setSliderData(res?.data as number)
        })
        .catch((error: any) => {
          console.log('error', error)
          setSliderData(null)
        })
    } else if (answerType === 'epsGrowth') {
      setSliderData(undefined)
      getEPSGrowthData(reqBodyForEpsGrowthData)
        .then((res: any) => {
          setSliderData(res?.data as number)
        })
        .catch((error: any) => {
          console.log('error', error)
          setSliderData(null)
        })
    } else if (answerType === 'ebitda') {
      setSliderData(undefined)
      getEBITAShare(reqBodyForEBITAData)
        .then((res: any) => {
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
        <RangeSliderComponent
          min={rcOption.min}
          max={rcOption.max}
          value={sliderValue}
          onChange={handleSliderChange}
          onChangeComplete={handleAfterChange}
          unit_for_min={rcOption.unit_for_min}
          unit_for_max={rcOption.unit_for_max}
        />
        {/* {answerType === 'targetBonus' && (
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
        )} */}
      </div>
      <div className={`${industryName ? 'act-panelcard-highlight' : ''}`}>
        <BarGraph
          value={silderData}
          min={rcOption.min}
          max={rcOption.max}
          heading={chartHeading}
          units={rcOption.unit_for_max}
          errorLabel={errorLabel}
        />
      </div>
    </div>
  )
}

export default ScreenWithBarGraph
