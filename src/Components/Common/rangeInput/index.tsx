/* eslint-disable no-unused-vars */
import React from 'react'
import 'rc-slider/assets/index.css'
import 'rc-tooltip/assets/bootstrap.css'
import TooltipSlider from './TooltipSlider'
import { formatNumber, currencyConverter } from '../Methods'

interface RangeSliderProps {
  min: number
  max: number
  value: [number, number]
  onChange: (value: number | number[]) => void
  onChangeComplete?: any
  unit?: string
  format?: string
  marksValue?: any
  // value:number
  dollarIcon?: string
}

const RangeSlider: React.FC<RangeSliderProps> = ({
  min,
  max,
  value,
  onChange,
  onChangeComplete,
  unit,
  format,
  marksValue,
  dollarIcon,
}) => {
  const marks = marksValue

  const handleSliderChange = (newValue: number | number[]) => {
    onChange(newValue)
  }

  const handleAfterChange = (newValue: number | number[]) => {
    onChangeComplete && onChangeComplete(newValue)
  }

  function dynamicFormatter(v: number) {
    return unit === '$'
      ? ` ${unit} ${formatNumber(v)}`
      : `  ${formatNumber(v)} ${unit}`
  }
  
  function currencyFormatter(v: number) {
    if (dollarIcon) {
      return `${dollarIcon}${currencyConverter(v)} ${unit}`
    } else {
      return `${currencyConverter(v)}`
    }
  }

  return (
    <div className="act-rcslider-box">
      <TooltipSlider
        tipFormatter={format ? currencyFormatter : dynamicFormatter}
        tipProps={{ overlayClassName: 'act-tooltip' }}
        onChange={handleSliderChange}
        onChangeComplete={handleAfterChange}
        min={min}
        max={max}
        value={value}
        marks={marks}
      />
    </div>
  )
}

export default RangeSlider
