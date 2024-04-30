import React, { useState } from 'react'
import StepComponent from '../../Common/StepComponent'
//import SpeedoMeter from '../../../Components/Common/SpeedMeter'
import styles from '../../Common/Onboarding.module.scss'
import RangeSlider from '../../../Components/Common/rangeInput'
import { getRolesAverageValues } from '../../../Components/Common/Methods'
import styles1 from '.././../../Components/Common/SpeedMeter/chart.module.scss'
//import CustomBarChart from '../../../Components/Common/BarGraph/CustomBarChart'
import dynamic from 'next/dynamic'
const CustomBarChart = dynamic(
  () => import('../../../Components/Common/BarGraph/CustomBarChart'),
  { ssr: false },
)

const CStep5 = ({ data, handleChangeQut, alldata }: any) => {
  const rcsliderOptions = data?.onboardingOption
  const defaultValue = alldata[data.postID]?.answer as number
  const rcOption = rcsliderOptions[0]

  const filteredData: any = Object.fromEntries(
    Object.entries(alldata).filter(
      // eslint-disable-next-line no-unused-vars
      ([_, value]: any) => value.answer_type === 'cRole',
    ),
  )
  const answerValues = Object.values(filteredData).map(
    (item: any) => item?.answer,
  )?.[0]

  const [sliderValue, setSliderValue] = useState<any>(
    defaultValue || rcOption.min,
  )

  const handleSliderChange = (value: any) => {
    setSliderValue(value)
  }
  React.useEffect(() => {
    const qutParam = {
      question_id: data?.postID || 1,
      answer_type: 'cLNoofyears',
      answer: Number(sliderValue),
      key_attribute: data?.keyAttr,
      sec_data: getRolesAverageValues(answerValues),
    }
    handleChangeQut(qutParam)
  }, [sliderValue])

  const [silderData, setSliderData] = useState(
    defaultValue || parseInt(rcOption.min),
  )
  const [errorLabel, setErrorLabel] = useState(false)
  const handleAfterChange = (value: any) => {
    setSliderData(value)
    setErrorLabel(true)
  }

  const chartData = {
    Yours: silderData || 1,
    Average: getRolesAverageValues(answerValues) || 0,
  }

  return (
    <div className={`${styles.act_stepsgrid} `}>
      <div>
        <StepComponent heading={data?.title} />
        <div className="mt-md-5 pt-2">
          <RangeSlider
            min={parseInt(rcOption.min)}
            max={parseInt(rcOption.max)}
            value={sliderValue}
            onChange={handleSliderChange}
            onChangeComplete={handleAfterChange}
            // unit={rcOption.unit_for_min + 's'}
            unit={
              sliderValue > 1
                ? rcOption.unit_for_min + 's'
                : rcOption.unit_for_min
            }
          />

          <div className="d-flex justify-content-between mt-1">
            <span>
              {rcOption.min} {rcOption.unit_for_min}{' '}
            </span>
            <span>
              {rcOption.max} {rcOption.unit_for_max}s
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
      <div className={`${'act-panelcard-highlight'}`}>
        <div className={styles1.act_chartBox}>
          <div className={`${styles1.act_chartBox__inner} text-center`}>
            <h2 className={styles1.act_chartBox__heading}>
              {'Your tenure compared to your peers'}
            </h2>
            <div>
              <CustomBarChart
                containerId="rolesss"
                value={chartData}
                min={1}
                max={20}
                units={rcOption.unit_for_min + 's'}
                errorLabel={errorLabel}
              />
              <p>Tenure</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CStep5
