import React from 'react'
import styles from '../../../../Companydashboard/dashboard/dashboard.module.scss'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import RangeSlider from '../../../../Components/Common/rangeInput'
import MultiSelect from '../../../../Components/customDropdown/MultiSelect'
const PageContent2 = (props: any) => {
  const { data2 } = props

  const options = data2?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({ value: el.items, label: el.items }),
  )
  const slider = [
    {
      acf_fc_layout: 'range_buttons',
      min: '1',
      unit_for_min: '',
      max: '30',
      unit_for_max: '',
      label: '1 to 30',
    },
  ]

  const rcsliderOptions = slider
  const selectedRange = rcsliderOptions[0]
  const [selectedvalues, setSelectedvalues] = React.useState([])
  const [sliderValue, setSliderValue] = React.useState<[number, number]>([
    0, 100,
  ])

  const handleSliderChange = (value: number | number[]) => {
    setSliderValue(value as [number, number])
  }
  return (
    <>
      <Formik
        initialValues={{}}
        validationSchema={() => {
          // Default empty schema if none of the conditions match
        }}
        onSubmit={(values, {}) => {
          // Add your form submission logic here
          console.log(values)

          // Proceed to the next step
        }}
      >
        <Form>
          <div className={`${styles['custom-dropdown']} m-4`}>
            <h5 className="fs-20 fw-semibold mt-5">
              Your CFO is expected to focus most on
              <br /> the following areas
            </h5>

            <MultiSelect
              options={options}
              setSelectedvalues={setSelectedvalues}
              selectedvalues={selectedvalues}
            />
            <div className="work-exp-slider-1">
              <h5 className="fs-20 fw-semibold mt-4">
                Work Experience Information
              </h5>
              <p
                className={`${styles['slide-range-1']} m-2  mt-4 fs-16 fw-medium`}
              >
                1.&nbsp;&nbsp;Minimum years of work experience at a VP level
              </p>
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
                <p
                  className="fs-14 mt-3"
                  style={{
                    fontStyle: 'italic',
                    color: 'rgba(50, 50, 50, 0.75)',
                  }}
                >
                  Slide to change value
                </p>
              </div>
            </div>
            <div className="work-exp-slider-2">
              <p
                className={`${styles['slide-range-1']} m-2  mt-4 fs-16 fw-medium`}
              >
                2.&nbsp;&nbsp;Minimum years of work experience as a CFO
              </p>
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
                <p
                  className="fs-14 mt-3"
                  style={{
                    fontStyle: 'italic',
                    color: 'rgba(50, 50, 50, 0.75)',
                  }}
                >
                  Slide to change value
                </p>
              </div>
            </div>
            <div className="work-exp-slider-3">
              <p
                className={`${styles['slide-range-1']} m-2 mt-4 fs-16 fw-medium`}
              >
                3.&nbsp;&nbsp;Minimum years of work experience as a CFO in a
                public <br /> company
              </p>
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
                <p
                  className="fs-14 mt-3"
                  style={{
                    fontStyle: 'italic',
                    color: 'rgba(50, 50, 50, 0.75)',
                  }}
                >
                  Slide to change value
                </p>
              </div>
            </div>
            <div className="work-exp-slider-4">
              <p
                className={`${styles['slide-range-1']} m-2  mt-4 fs-16 fw-medium`}
              >
                4.&nbsp;Total Compensation Range
              </p>
              <div className={`${styles['field-container-csuit']} `}>
                <div
                  className={`${styles['field-label-suit-slider']} form-floating`}
                >
                  <Field
                    type="ticket_symbol"
                    className="form-control"
                    name="ticket_symbol"
                    id="ticket_symbol"
                    autoComplete="off"
                    placeholder=" "
                  />
                  <label htmlFor="ticket_symbol" className="form-label">
                    Min (in millions of dollars)
                  </label>
                  <ErrorMessage
                    className="error"
                    name="ticket_symbol"
                    component="div"
                  />
                </div>

                <div
                  className={`${styles['field-label-suit-slider']} form-floating`}
                >
                  <Field
                    type="company_name"
                    className="form-control"
                    name="company_name"
                    id="company_name"
                    autoComplete="off"
                    placeholder=" "
                  />
                  <label htmlFor="company_name" className="form-label">
                    Max (in millions of dollars)
                  </label>
                  <ErrorMessage
                    className="error"
                    name="company_name"
                    component="div"
                  />
                </div>
              </div>
            </div>
          </div>
        </Form>
      </Formik>
    </>
  )
}

export default PageContent2
