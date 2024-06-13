import React, { useEffect, useState } from 'react'
import styles from '../../../../Companydashboard/dashboard/dashboard.module.scss'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import RangeSlider from '../../../../Components/Common/rangeInput'
import MultiSelect from '../../../../Components/customDropdown/MultiSelect'
import { Col } from 'react-bootstrap'

const intialValues = {
  select: [],
  inp1: null,
  inp2: null,
  inp3: null,
  inp4: '',
  inp5: '',
}

const PageContent2 = (props: any) => {
  const { data2, handleChange, selected, data, formSelect, userRoles } = props

  const selectedRole = userRoles || data[1]?.[0]?.value
  const selectedAchievements = data2?.onboardingOption
    .find((option: any) => option.acf_fc_layout === 'multilevel_dropdown')
    ?.multilevel_dropdown?.find((obj: any) => obj.main_option === selectedRole)

  const [options, setOptions] = useState<any>()
  React.useEffect(() => {
    const options = selectedAchievements?.sub_options.map((option: any) => ({
      value: option.sub_options,
      label: option.sub_options,
    }))
    setOptions(options)
  }, [selectedAchievements])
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
  // const [selectedvalues, setSelectedvalues] = React.useState([])
  // const [sliderValue, setSliderValue] = React.useState<[number, number]>([
  //   0, 100,
  // ])

  // const handleSliderChange = (value: number | number[]) => {
  //   setSliderValue(value as [number, number])
  // }

  const [formData, setFormData] = useState(
    Object.values(selected).every((x: any) => x != '' || x.length != 0)
      ? selected
      : intialValues,
  )
  // const handleInput = (type: string, val: never[]) => {
  //   console.log(type, val)
  //   setFormData({ ...formData, [type]: val })
  // }
  const handleInput = (type: string, val: any | never[]) => {
    let filteredValue = val
    if (typeof val === 'string') {
      if (!isNaN(parseFloat(val))) {
        filteredValue = (parseFloat(val) * 1000000).toString()
      }

      filteredValue = val.replace(/[^0-9$.]/g, '')
    }
    setFormData({ ...formData, [type]: filteredValue })
  }
  const role = formSelect['1'][0].value

  const roleABBR = role?.match(/\((.*?)\)/)?.[1]

  useEffect(() => {
    handleChange(formData)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData])

  return (
    <>
      <Formik
        initialValues={{}}
        // validationSchema={() => {
        //   // Default empty schema if none of the conditions match
        // }}
        onSubmit={(values, {}) => {
          // Add your form submission logic here
          console.log(values)

          // Proceed to the next step
        }}
      >
        <Form>
          <div className={`${styles['custom-dropdown']} `}>
            <h5 className="fs-20 fw-semibold mt-5">
              Your {roleABBR !== undefined ? roleABBR : role} is expected to
              focus most on
              <br /> the following areas
            </h5>

            <MultiSelect
              options={options}
              setSelectedvalues={(v: never[]) =>
                handleInput('select', v?.length > 0 ? v : '')
              }
              selectedvalues={formData['select']}
            />

            <h5 className="fs-20 fw-semibold mt-4">
              Work Experience Information
            </h5>
            {/* <div className="work-exp-slider-1">
              <p
                className={`${styles['slide-range-1']} m-2  mt-4 fs-16 fw-medium`}
              >
                1.Minimum years of work experience at a VP level
              </p>
              <div className="act-bgtransparent my-5 me-xl-8 pe-xl-8">
                <RangeSlider
                  min={parseInt(selectedRange.min)}
                  max={parseInt(selectedRange.max)}
                  value={formData['inp1']}
                  onChange={(e: any) => handleInput('inp1', e)}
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
                <p className="fs-14 mt-3 fst-italic text-light-emphasis">
                  Slide to change value
                </p>
              </div>
            </div> */}
            <div className="work-exp-slider-2">
              <p
                className={`${styles['slide-range-1']} m-2  mt-4 fs-16 fw-medium`}
              >
                Minimum years of work experience as a{' '}
                {roleABBR !== undefined ? roleABBR : role}
              </p>
              <div className=" act-bgtransparent my-5 me-xl-8 pe-xl-8">
                <RangeSlider
                  min={parseInt(selectedRange.min)}
                  max={parseInt(selectedRange.max)}
                  value={formData['inp2']}
                  onChange={(e: any) => handleInput('inp2', e)}
                  unit={selectedRange.unit_for_min}
                  step={1}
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
            {/* <div className="work-exp-slider-3">
              <p
                className={`${styles['slide-range-1']} m-2 mt-4 fs-16 fw-medium`}
              >
                3.Minimum years of work experience as a CFO in a public <br />
                company
              </p>
              <div className="orm-floating form-group act-bgtransparent my-5 me-xl-8 pe-xl-8">
                <RangeSlider
                  min={parseInt(selectedRange.min)}
                  max={parseInt(selectedRange.max)}
                  value={formData['inp3']}
                  onChange={(e: any) => handleInput('inp3', e)}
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
            </div> */}
            <div className="work-exp-slider-4">
              <p
                className={`${styles['slide-range-1']} m-2  mt-4 fs-16 fw-medium`}
              >
                Total Compensation Range
              </p>
              <div className="row">
                <Col xl={6}>
                  <div
                    className={`${styles['field-label-suit']} form-floating mb-2`}
                  >
                    <Field
                      type="text"
                      className="form-control"
                      name="ticket_symbol"
                      id="ticket_symbol"
                      autoComplete="off"
                      placeholder=" "
                      value={formData['inp4']}
                      onChange={(e: any) => {
                        const value = isNaN(e.target.value)
                          ? ''
                          : parseInt(e.target.value)
                        handleInput('inp4', value)
                      }}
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
                </Col>
                <Col xl={6}>
                  <div
                    className={`${styles['field-label-suit']} form-floating`}
                  >
                    <Field
                      type="text"
                      className="form-control"
                      name="company_name"
                      id="company_name"
                      autoComplete="off"
                      placeholder=" "
                      value={formData['inp5']}
                      onChange={(e: any) => {
                        const value = isNaN(e.target.value)
                          ? ''
                          : parseInt(e.target.value)
                        handleInput('inp5', value)
                      }}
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
                </Col>
              </div>
            </div>
          </div>
        </Form>
      </Formik>
    </>
  )
}

export default PageContent2
