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
  format?: any
  marks?: any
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
    format,
    marks,
  } = props
  return (
    <div className="mt-5 pt-2 w-100" style={{marginRight:"20px"}}>
      <RangeSlider
        min={parseInt(min)}
        max={parseInt(max)}
        value={value}
        onChange={onChange}
        onChangeComplete={onChangeComplete}
        format={format}
        unit={unit_for_min}
        marksValue={marks}
      />
      {!marks && (
       <div className="d-flex justify-content-between mt-1">
          {unit_for_min && unit_for_max === '$' ? (
            <>
              <span>
                {unit_for_min} {min}
              </span>
              <span>
                {unit_for_max} {max}
              </span>
            </>
          ) : (
            <>
              <span>
                {min} {unit_for_min}
              </span>
              <span>
                {max} {unit_for_max}
              </span>
            </>
          )}

        </div>
      )}
      
      {!marks ? (
  <p className="fs-14 mt-4" style={{ fontStyle: 'italic', color: 'rgba(50, 50, 50, 0.75)' }}>
    Slide to change {unit_for_min}
  </p>
) : (
  <p className="fs-14 mt-5" style={{ fontStyle: 'italic', color: 'rgba(50, 50, 50, 0.75)' }}>
    Another set to load when marks is false
  </p>
)}
    </div>
  )
}

export default RangeSliderComponent
