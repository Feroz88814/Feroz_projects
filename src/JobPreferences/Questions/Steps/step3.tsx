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
  sliderRangeValue: any
  // eslint-disable-next-line no-unused-vars
  onSliderRangeChange: (value: [number, number]) => void // Change the type of the function parameter to [number, number]
}

const Step3: React.FC<Step3Props> = ({
  data,
  sliderRangeValue,
  onSliderRangeChange,
}) => {
  const { title, subContent, onboardingOption } = data
  // eslint-disable-next-line no-unused-vars
  const [selectedRange, setSelectedRange] = useState({
    min: onboardingOption[0].min,
    max: onboardingOption[0].max,
    unit_for_min: onboardingOption[0].unit_for_min,
    unit_for_max: onboardingOption[0].unit_for_max,
  })

  const [sliderValue, setSliderValue] = useState<[number, number]>([
    parseInt(selectedRange.min),
    parseInt(selectedRange.max),
  ])

  useEffect(() => {
    onSliderRangeChange(sliderValue)
  }, [sliderValue, onSliderRangeChange])

  const handleSliderChange = (value: number | number[]) => {
    if (typeof value === 'number') {
      const newValue = Math.ceil(value / 10) * 10
      setSliderValue([newValue, sliderValue[1]]) // Update the first value of the tuple, keep the second value unchanged
    }
  }
  useEffect(() => {
    setSliderValue(sliderRangeValue)
  }, [])

  return (
    <Row className="justify-content-between">
      <Col md={7}>
        <div className={styles.frm_sp}>
          <div>
            <h2>{title || 'Loading..'}</h2>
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
          options={[]} // Pass an empty array as options since it's not being used
          selectedOptions={[]} // Pass an empty array as selectedOptions since it's not being used
          sliderValue={sliderValue[0]} // Pass only the first value of the tuple
          fromStep={false}
        />
      </Col>
    </Row>
  )
}

export default Step3
