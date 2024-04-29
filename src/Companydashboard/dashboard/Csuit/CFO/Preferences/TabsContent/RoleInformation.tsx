import React from 'react'
import styles from '../ModalContent/modal.module.scss'
import Accordion from 'react-bootstrap/Accordion'
import RangeSlider from '../../../../../../Components/Common/rangeInput'

function RoleInformation() {
  // Array containing checkbox options
  const checkboxOptions = [
    { id: '1', label: 'Margin Expansion' },
    { id: '2', label: 'Digitization of Finance function ' },
    { id: '3', label: 'Controls and risk management' },
    { id: '4', label: 'Managing revenue growth & investments' },
    { id: '5', label: 'M&A experience' },
    { id: '6', label: 'Fundraising through debt' },
    { id: '7', label: 'Fundraising through Equity' },
  ]
  const [selectedOptions, setSelectedOptions] = React.useState<string[]>([])
  const handleCheckboxChange = (id: string) => {
    if (selectedOptions.includes(id)) {
      setSelectedOptions(selectedOptions.filter((option) => option !== id))
    } else {
      if (selectedOptions.length < 3) {
        setSelectedOptions([...selectedOptions, id])
      }
    }
  }

  const slider = [
    {
      acf_fc_layout: 'range_buttons',
      min: '0',
      unit_for_min: '',
      max: '30',
      unit_for_max: '',
      label: '1 to 30',
    },
  ]

  const rcsliderOptions = slider
  const selectedRange = rcsliderOptions[0]
  const [sliderValue, setSliderValue] = React.useState<[number, number]>([
    0, 100,
  ])
  const handleSliderChange = (value: number | number[]) => {
    setSliderValue(value as [number, number])
  }
  return (
    <div className="m-2">
      <Accordion flush>
        <Accordion.Item eventKey="0">
          <Accordion.Header className="mb-3 ">
            <p className="fs-18 fw-semibold">
              Your CFO is expected to focus most on the following areas
            </p>
          </Accordion.Header>
          <Accordion.Body>
            <span>Prioritize up to 3 choices</span>
            {checkboxOptions.map(({ id, label }, index) => (
              <div
                key={index}
                className="d-flex gap-3 py-3 border-bottom fw-medium fs-18"
              >
                <input
                  type="checkbox"
                  name="onboardingOption"
                  className={`${styles.checkbox_border_primary} fs-20 border-primary`}
                  value={label}
                  onChange={() => handleCheckboxChange(id)}
                  disabled={
                    selectedOptions.length === 3 &&
                    !selectedOptions.includes(id)
                  }
                />
                <div className={`${styles.custom_checkbox}`}></div>
                {label}
              </div>
            ))}
          </Accordion.Body>
        </Accordion.Item>
        <Accordion.Item eventKey="1" className="mt-4 border-bottom">
          <Accordion.Header className="mb-3">
            <p className="fs-18 fw-semibold">Work Experience Information</p>
          </Accordion.Header>
          <Accordion.Body className="border-bottom">
            <span className="fs-16 fw-semibold text-light-emphasis">
              1.Minimum years of work experience at a VP level
            </span>
            <div className="orm-floating form-group act-bgtransparent my-5 me-xl-8 pe-xl-8">
              <RangeSlider
                min={parseInt(selectedRange.min)}
                max={parseInt(selectedRange.max)}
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
              <p className="fs-14 mt-3 text-light-emphasis fst-italic">
                Slide to change value
              </p>
            </div>
          </Accordion.Body>
        </Accordion.Item>
        <div className="d-flex justify-content-end p-4 gap-4">
          <button className="act-btn act-border-pri-info px-5">Cancel</button>
          <button type="submit" className="act-btn act-btn-primary py-2">
            Save Changes
          </button>
        </div>
      </Accordion>
    </div>
  )
}

export default RoleInformation
