/* eslint-disable no-unused-vars */
import React from 'react'
import Slider from 'rc-slider'
import Tooltip from 'rc-tooltip'
import 'rc-slider/assets/index.css'
import 'rc-tooltip/assets/bootstrap.css'
import TooltipSlider from './TooltipSlider'

interface RangeSliderProps {
  min: number
  max: number
  value: [number, number]
  onChange: (value: number | number[]) => void
}

const RangeSlider: React.FC<RangeSliderProps> = ({
  min,
  max,
  value,
  onChange,
}) => {
  const marks = {
    [min]: min,
    [max]: max,
  }

  const handleSliderChange = (newValue: number | number[]) => {
    onChange(newValue)
  }

  function dynamicFormatter(v: number) {
    return `${v} MN`
  }

  return (
    <div style={{ margin: '20px' }}>
      <TooltipSlider
        tipFormatter={dynamicFormatter}
        tipProps={{ overlayClassName: 'foo' }}
        onChange={handleSliderChange}
        min={min}
        max={max}
      />
    </div>
  )
}

export default RangeSlider
