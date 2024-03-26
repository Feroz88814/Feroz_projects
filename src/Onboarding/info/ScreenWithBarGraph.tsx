import React from 'react'
import StepComponent from '../Common/StepComponent'
import RangeSliderComponent from '../Common/RangeSliderComponent'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import BarGraph from '../../Components/Common/BarGraph'
import {
  calculatePercentages,
  currencyConverter,
} from '../../Components/Common/Methods'
import {
  getEPSGrowthData,
  getExecutiveBonusComparisonData,
  getGrossMarginValue,
  getRevenueGrowthData,
} from '../../pages/api/onboardingSec'
import { getUserType } from '../../pages/api/onboarding'

const ScreenWithBarGraph = ({
  data,
  chartHeading,
  setIsVideoSmall,
  handleChangeQut,
  answerType,
  alldata,
  industryName,
  revenue,
}: any) => {
  const rcsliderOptions = data?.onboardingOption || []
  const rcOption = rcsliderOptions[0]
  const defaultValue = alldata && (alldata[data?.postID]?.answer as number)
  const [silderData, setSliderData] = React.useState<any>(0)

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
      const cashBonus = calculatePercentages(test[0]?.answer, sliderValue)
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
        sec_data: silderData,
      }
      handleChangeQut && handleChangeQut(qutParam)
    }
  }, [sliderValue, data?.postID, silderData])

  React.useEffect(() => {
    handleAfterChange(sliderValue)
  }, [])

  const getrole: any = Object.values(alldata).filter(
    (value: any) =>
      value?.answer_type === 'cRole' || value?.answer_type === 'myManager',
  )
  const mystring = getrole?.[0]?.answer
  const getTitle = mystring?.match(/\((.*?)\)/)

  const handleAfterChange = (value: any) => {
    const getUser = getUserType('user')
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

    const reqBodyForExecBonusComp = {
      industry: industryName,
      revenue: revenue,
      designation: getUser != 'CEO' ?  getUser : getTitle?.[1],
      CashBonusVal: parseInt(annualCash) || 0, // need to relook
    }

    

    if (answerType === 'revenueGrowth') {
      getRevenueGrowthData(reqBodyforGrowthData)
        .then((res: any) => {
          setSliderData(res?.data as number)
        })
        .catch((error: any) => {
          console.log('error', error)
          setSliderData(null)
        })
    } else if (answerType === 'grossMargin') {
      getGrossMarginValue(reqBodyForMarginValue)
        .then((res: any) => {
          setSliderData(res?.data as number)
        })
        .catch((error: any) => {
          console.log('error', error)
          setSliderData(null)
        })
    } else if (answerType === 'epsGrowth') {
      getEPSGrowthData(reqBodyForEpsGrowthData)
        .then((res: any) => {
          setSliderData(res?.data as number)
        })
        .catch((error: any) => {
          console.log('error', error)
          setSliderData(null)
        })
    } else if (answerType === 'targetBonus') {
      const test: any = Object.values(alldata).filter((itm: any) => {
        if (itm.answer_type === 'annualbasesalary') {
          return itm
        }
      })
      const cashBonus = calculatePercentages(test[0]?.answer, value)
      const reqBody = {
        ...reqBodyForExecBonusComp,
        CashBonusVal: Math.round(cashBonus),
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
      <div className={`${industryName ? 'act-panelcard-highlight' : ''}`}>
        <BarGraph
          value={silderData}
          min={rcOption.min}
          max={rcOption.max}
          heading={chartHeading}
          units={rcOption.unit_for_max}
        />
      </div>
    </div>
  )
}

export default ScreenWithBarGraph
