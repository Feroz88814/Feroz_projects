import React, { useState, useEffect } from 'react'
import styles from '../../jobpreference.module.scss'
import { Col, Row } from 'react-bootstrap'
import RangeSlider from '../../../Components/Common/rangeInput'
import JobRolesCard from '../JobRolesCard'

const Step3 = () => {
  const data = [
    {
      acf_fc_layout: 'range_buttons',
      min: '10',
      unit_for_min: '%',
      max: '100',
      unit_for_max: '%',
      label: '-20  to 100',
    },
  ]

  const rcsliderOptions = data
  const [selectedRange, setSelectedRange] = useState(rcsliderOptions[0])
  console.log('--21--', setSelectedRange)
  const [sliderValue, setSliderValue] = useState<[number, number]>([10, 100])
  const [options, setOptions] = useState<
    Array<{ label: string; value: string }>
  >([]) // Update the type of options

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
            <h2>Minimum expected increase in Total compensation</h2>
            <p>
              We will not share this data with prospective employers. This data
              will help Actualized match you better.
            </p>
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
