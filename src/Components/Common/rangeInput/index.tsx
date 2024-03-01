/* eslint-disable no-unused-vars */
import React from 'react'
import 'rc-slider/assets/index.css'
import 'rc-tooltip/assets/bootstrap.css'
import TooltipSlider from './TooltipSlider'
import { formatNumber } from '../Methods'

interface RangeSliderProps {
  min: number
  max: number
  value: [number, number]
  onChange: (value: number | number[]) => void
  onChangeComplete?: any
  unit?: string
  // value:number
}

const RangeSlider: React.FC<RangeSliderProps> = ({
  min,
  max,
  value,
  onChange,
  onChangeComplete,
  unit,
}) => {
  const marks = {
    [min]: min,
    [max]: max,
  }

  const handleSliderChange = (newValue: number | number[]) => {
    onChange(newValue)
  }

  const handleAfterChange = (newValue: number | number[]) => {
    onChangeComplete&& onChangeComplete(newValue)
  }

  function dynamicFormatter(v: number) {
    return `${formatNumber(v)} ${unit}`
  }

  return (
    <div className="act-rcslider-box">
      <TooltipSlider
        tipFormatter={dynamicFormatter}
        tipProps={{ overlayClassName: 'act-tooltip' }}
        onChange={handleSliderChange}
        onChangeComplete={handleAfterChange}
        min={min}
        max={max}
        value={value}
      />
    </div>
  )
}

export default RangeSlider
