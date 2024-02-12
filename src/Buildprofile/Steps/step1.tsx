import React, { useState, useEffect } from 'react'
import * as Yup from 'yup'
import { useRouter } from 'next/router'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import Leftvideo from '../../../Onboarding/Common/leftVideo'
import Link from 'next/link'

import RangeSlider from '../../Components/Common/rangeInput'
interface RegistrationFormValues {
  email: string
  labelTexts: string[]
}

const Step1 = () => {
  const data = [
    {
      acf_fc_layout: 'range_buttons',
      min: '50',
      unit_for_min: 'Mn',
      max: '1',
      unit_for_max: 'Bn',
      label: '50 Mn to 1 Bn',
    },
    {
      acf_fc_layout: 'range_buttons',
      min: '1',
      unit_for_min: 'Bn',
      max: '700',
      unit_for_max: 'Bn',
      label: 'Over 1 Bn to 700 Bn',
    },
  ]

  const rcsliderOptions = data

  const [selectedOption, setSelectedOption] = useState(rcsliderOptions[0].label)

  const [selectedRange, setSelectedRange] = useState(rcsliderOptions[0])

  const [sliderValue, setSliderValue] = useState<[number, number]>([0, 100])

  const handleSliderChange = (value: number | number[]) => {
    setSliderValue(value as [number, number])
  }

  const handleOptionClick = (option: any) => {
    setSelectedOption(option.label)
    setSelectedRange(option)
  }

  useEffect(() => {
    const body = document.body
    if (body) {
      body.classList.add('removeframeborder')
      return () => {
        body.classList.remove('removeframeborder')
      }
    }
  }, [])

  return (
    <div>
      <>
        <div>
          <h2>Your company's annual revenue is:</h2>
          <div className={`${styles.act_radiogroup} align-items-md-start`}>
            {rcsliderOptions.map((option: any) => (
              <label
                key={option.label}
                className={`${styles.act_selectionlabel} act-radiolabel ${
                  selectedOption === option.label
                    ? 'act-selectionlabel-checked'
                    : ''
                }`}
              >
                <input
                  type="radio"
                  name="onboardingOption"
                  value={option.label}
                  checked={selectedOption === option.label}
                  onChange={() => {
                    handleOptionClick(option)
                    setSliderValue(0 as any)
                  }}
                />
                {option.label}
              </label>
            ))}
          </div>
          <div className="orm-floating form-group act-bgtransparent my-3 me-xl-5 pe-xl-5 col-md-10">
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
            <p
              className="fs-14 mt-3"
              style={{
                fontStyle: 'italic',
                color: 'rgba(50, 50, 50, 0.75)',
              }}
            >
              Slide to change numbers
            </p>
          </div>
        </div>
      </>
    </div>
  )
}

export default Step1
