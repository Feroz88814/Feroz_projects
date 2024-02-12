import React, { useState, useEffect } from 'react'

import { useRouter } from 'next/router'

import RangeSlider from '../../Components/Common/rangeInput'
interface RegistrationFormValues {
  email: string
  labelTexts: string[]
}

const Step6 = () => {
  const data = [
    {
      acf_fc_layout: 'range_buttons',
      min: '-20%',
      unit_for_min: '%',
      max: '100%',
      unit_for_max: '%',
      label: '-20  to 100',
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

  const router = useRouter()
  const totalSteps = 4
  const [currentStep, setCurrentStep] = useState(1)
  // const [submittedEmail, setSubmittedEmail] = useState('')

  useEffect(() => {
    const body = document.body
    if (body) {
      body.classList.add('removeframeborder')
      return () => {
        body.classList.remove('removeframeborder')
      }
    }
  }, [])

  const handleContinue = (values: RegistrationFormValues) => {
    console.log('Handling continue for step:', currentStep)
    console.log('Form values:', values)
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  return (
    <div>
      {currentStep === 1 && (
        <>
          <div>
            <h2>
              What is the Revenue Growth (CAGR) of
              <br /> your company for the past 3 years?
            </h2>
            <br />
            <br />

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
                Slide to change %
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default Step6
