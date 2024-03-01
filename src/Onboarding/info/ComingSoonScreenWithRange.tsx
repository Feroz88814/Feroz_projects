import React from 'react'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import RangeSliderComponent from '../Common/RangeSliderComponent'
import StepComponent from '../Common/StepComponent'
import ComingSoon from '../../../public/images/coming-soon.png'
import Image from 'next/image'

const ComingSoonScreenSlider = ({
  data,
  handleChangeQut,
  answerType,
  alldata,
}: any) => {
  const rcsliderOptions = data?.onboardingOption || []

  const rcOption = rcsliderOptions[0]

  const [sliderValue, setSliderValue] = React.useState<any>(0)

  const handleSliderChange = (value: number | number[]) => {
    setSliderValue(value as [number, number])
  }
  console.log('raj', answerType)
  const [unitForDB, setUnitForDB] = React.useState('')

  React.useEffect(() => {
    if (rcOption.unit_for_min === 'M') setUnitForDB('000000')
  }, [rcOption.unit_for_min])

  React.useEffect(() => {
    const qutParam = {
      question_id: data?.postID,
      answer_type: answerType,
      answer: sliderValue + unitForDB,
      key_attribute: data?.keyAttr,
      sec_data: sliderValue + unitForDB,
    }
    handleChangeQut && handleChangeQut(qutParam)
  }, [sliderValue])

  return (
    <div className={`${styles.act_stepsgrid} `}>
      <div>
        <StepComponent heading={data?.title} description={data?.subContent} />
        <RangeSliderComponent
          min={rcOption.min}
          max={rcOption.max}
          value={sliderValue}
          onChange={handleSliderChange}
          unit_for_min={rcOption.unit_for_min}
          unit_for_max={rcOption.unit_for_max}
        />
      </div>

      <Image src={ComingSoon} alt="chart" className={styles.act_chartBox} />
    </div>
  )
}

export default ComingSoonScreenSlider
