import React, { useState, useEffect } from 'react'
import styles from '../../jobpreference.module.scss'
import { Col, Row } from 'react-bootstrap'
import RangeSlider from '../../../Components/Common/rangeInput'
import JobRolesCard from '../JobRolesCard'
interface Step3Props {
  data: {
    title: string
    subContent: string
    onboardingOption: {
      acf_fc_layout: string
      min: string
      unit_for_min: string
      max: string
      unit_for_max: string
      label: string
    }[]
  }
}
const Step3: React.FC<Step3Props> = ({ data }) => {
  const { title, subContent, onboardingOption } = data
  const [selectedRange, setSelectedRange] = useState({
    min: onboardingOption[0].min,
    max: onboardingOption[0].max,
    unit_for_min: onboardingOption[0].unit_for_min,
    unit_for_max: onboardingOption[0].unit_for_max,
  })
  console.log('--28--', setSelectedRange)
  const [sliderValue, setSliderValue] = useState<[number, number]>([
    parseInt(selectedRange.min),
    parseInt(selectedRange.max),
  ])
  const [options, setOptions] = useState<
    Array<{ label: string; value: string }>
  >([])

  useEffect(() => {
    const generatedOptions = []
    for (let i = sliderValue[0]; i <= sliderValue[1]; i += 10) {
      generatedOptions.push({ label: `${i}%`, value: `${i}%` }) // Update the format of each option
    }
    setOptions(generatedOptions)
  }, [sliderValue])

  const handleSliderChange = (value: number | number[]) => {
    if (typeof value === 'number') {
      const newValue = Math.ceil(value / 10) * 10
      setSliderValue([newValue, sliderValue[1]])
    }
  }

  return (
    <Row className="justify-content-between">
      <Col md={7}>
        <div className={styles.frm_sp}>
          <div>
            <h2>{title}</h2>
            <p>{subContent}</p>
            <div className={styles.slider_range}>
              <RangeSlider
                min={parseInt(selectedRange.min)}
                max={
                  selectedRange.max === '1' ? 1000 : parseInt(selectedRange.max)
                }
                value={sliderValue}
                onChange={handleSliderChange}
                unit={selectedRange.unit_for_min}
              />
              <div className="d-flex justify-content-between mt-1">
                <span>
                  {selectedRange.min} {selectedRange.unit_for_min}{' '}
                </span>
                <span>
                  {selectedRange.max} {selectedRange.unit_for_max}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Col>
      <Col md={5}>
        <JobRolesCard
          options={options}
          selectedOptions={[]}
          sliderValue={sliderValue[0]}
          fromStep={false}
        />
      </Col>
    </Row>
  )
}

export default Step3
