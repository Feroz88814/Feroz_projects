import React, { useState, useEffect } from 'react'
import * as Yup from 'yup'
import { useRouter } from 'next/router'
import RangeSlider from '../../Components/Common/rangeInput'
import styles from '../../Onboarding/Common/StepComponent/StepsComponent.module.scss'
interface RegistrationFormValues {
  email: string
  labelTexts: string[]
}

const Step2 = () => {
  const data = [
    {
      acf_fc_layout: 'range_buttons',
      min: '1',
      unit_for_min: 'Country',
      max: '30',
      unit_for_max: 'Countries',
      label: '1 country to 30+ countries',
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

  // const handleOtpInput = (
  //   e: React.ChangeEvent<HTMLInputElement>,
  //   index: number,
  // ) => {
  //   const inputValue = e.target.value
  //   // formik.setFieldValue(`otp[${index}]`, inputValue);

  //   // Move to the next input field
  //   if (inputValue !== '' && index < 5) {
  //     const nextInput = document.getElementById(
  //       `otp[${index + 1}]`,
  //     ) as HTMLInputElement
  //     if (nextInput) {
  //       nextInput.focus()
  //     }
  //   }
  // }

  return (
    <div>
      <>
        <div>
          <h1
            className={`${styles.act_stepsContent_heading} fw-semibold fs-32`}
          >
            Your company operates in:
          </h1>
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
              Slide to change numbers
            </p>
          </div>
        </div>
      </>
    </div>
  )
}

export default Step2
