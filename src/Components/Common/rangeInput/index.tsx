/* eslint-disable no-unused-vars */
import React from 'react'
import 'rc-slider/assets/index.css'
import 'rc-tooltip/assets/bootstrap.css'
import TooltipSlider from './TooltipSlider'
import { formatNumber, currConvPointValues } from '../Methods'
import { useRouter } from 'next/router'

interface RangeSliderProps {
  min: number
  max: number
  value: [number, number]
  onChange: (value: number | number[]) => void
  onChangeComplete?: any
  unit?: string
  format?: string
  marksValue?: any
  step?: number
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
  step,
}) => {
  const marks = marksValue

  const router = useRouter()

  const handleSliderChange = (newValue: number | number[]) => {
    onChange(newValue)
  }

  const handleAfterChange = (newValue: number | number[]) => {
    onChangeComplete && onChangeComplete(newValue)
  }

  const pathCheck = router.asPath === '/onboarding/CEO' ? true : false
  const isValueStockOptions =
    router.asPath === '/onboarding/CEO/value-of-stock-options' ? true : false

  function dynamicFormatter(v: number) {
    if (isValueStockOptions) {
      return unit === '$'
        ? ` ${unit} ${formatNumber(v)}`
        : `${currConvPointValues(v)}`
    } else {
      return unit === '$'
        ? ` ${unit} ${formatNumber(v)}`
        : `${formatNumber(v)} ${unit}`
    }
  }

  function currencyFormatter(v: number) {
    if (dollarIcon && pathCheck && format !== 'number') {
      return `${dollarIcon}${currConvPointValues(v)} ${unit}`
    } else if (dollarIcon && format !== 'number') {
      return `${dollarIcon}${currConvPointValues(v)}`
    } else if (format === 'number') {
      return `${dollarIcon} ${formatNumber(v)}`
    } else {
      return `${currConvPointValues(v)}`
    }
  }

  return (
    <div className="act-rcslider-box">
      <TooltipSlider
        tipFormatter={format ? currencyFormatter : dynamicFormatter}
        tipProps={{ overlayClassName: 'act-tooltip z-0' }}
        onChange={handleSliderChange}
        onChangeComplete={handleAfterChange}
        min={min}
        max={max}
        value={value}
        marks={marks}
        step={step}
      />
    </div>
  )
}

export default RangeSlider
