import React from 'react'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import RangeSliderComponent from '../Common/RangeSliderComponent'
import StepComponent from '../Common/StepComponent'
import ComingSoon from '../../../public/images/coming-soon.png'
import Image from 'next/image'
import {
  convertToNumber,
  currencyConverter,
} from '../../Components/Common/Methods'

const ComingSoonScreenSlider = ({
  data,
  handleChangeQut,
  answerType,
  alldata,
}: any) => {
  const getOptions = data?.onboardingOption[0]
  const rcsliderOptions = {
    ...data?.onboardingOption[0],
    min: convertToNumber(getOptions.min + getOptions.unit_for_min),
    max: convertToNumber(getOptions.max + getOptions.unit_for_max),
  }
  const defaultValue = alldata && (alldata[data?.postID]?.answer as number)
  const marks: any = {}
  const noCurrency = [
    'grantpriceoflatest',
    'vestingperiod',
    'companycurrentdebt',
    'companycurrentequity',
    'changeintaxrate',
    'performanceperiod',
    'blackscholesvalue',
  ]
  if (!noCurrency.includes(answerType)) {
    marks[rcsliderOptions.min] = currencyConverter(rcsliderOptions.min)
    marks[rcsliderOptions.max] = currencyConverter(rcsliderOptions.max)
  }
  const [sliderValue, setSliderValue] = React.useState<any>(
    defaultValue || rcsliderOptions.min,
  )

  const handleSliderChange = (value: number | number[]) => {
    setSliderValue(value as [number, number])
  }

  // const handleSliderChange = (value: number | number[]) => {
  //   const roundedValue = Math.round(value as number / 100) * 100
  //   setSliderValue(roundedValue)
  // }



  // React.useEffect(() => {
  //   setSliderValue(defaultValue)
  // }, [])

  React.useEffect(() => {
    const qutParam = {
      question_id: data?.postID,
      answer_type: answerType,
      answer: sliderValue,
      key_attribute: data?.keyAttr,
      sec_data: sliderValue,
    }
    handleChangeQut(qutParam)
  }, [sliderValue, data])

  console.log(currencyConverter(sliderValue));
  return (
    <div className={`${styles.act_stepsgrid} `}>
      <div>
        <StepComponent heading={data?.title} description={data?.subContent} />
        <RangeSliderComponent
          min={rcsliderOptions?.min}
          max={rcsliderOptions?.max}
          value={sliderValue}
          format={answerType === 'totalvalueofm&adeals' ? 'dollars' : ''}
          onChange={handleSliderChange}
          unit_for_min={rcsliderOptions?.unit_for_min}
          unit_for_max={rcsliderOptions?.unit_for_max}
          marks={Object.keys(marks).length > 0 ? marks : null}
        />
      </div>
      <div className={'act-panelcard-highlight'}>
        <Image src={ComingSoon} alt="chart" className={styles.act_chartBox} />
      </div>
    </div>
  )
}

export default ComingSoonScreenSlider
