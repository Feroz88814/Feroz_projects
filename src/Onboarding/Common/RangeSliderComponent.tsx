import React from 'react'
import RangeSlider from '../../Components/Common/rangeInput'
interface props {
  min: string
  max: string
  value: any
  onChange: any
  onChangeComplete?: any
  unit_for_min: string
  unit_for_max: string
}
const RangeSliderComponent = (props: props) => {
  const {
    min,
    max,
    value,
    onChange,
    onChangeComplete,
    unit_for_min,
    unit_for_max,
  } = props
  return (
    <div className="mt-md-5 pt-2 w-100">
      <RangeSlider
        min={parseInt(min)}
        max={parseInt(max)}
        value={value}
        onChange={onChange}
        onChangeComplete={onChangeComplete}
        unit={unit_for_min}
      />

      <div className="d-flex justify-content-between mt-1">
        <span>
          {min} {unit_for_min}{' '}
        </span>
        <span>
          {max} {unit_for_max}
        </span>
      </div>
      <p
        className="fs-14 mt-3"
        style={{ fontStyle: 'italic', color: 'rgba(50, 50, 50, 0.75)' }}
      >
        Slide to change {unit_for_min}
      </p>
    </div>
  )
}

export default RangeSliderComponent
