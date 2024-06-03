import React, { useRef, useState } from 'react'
import styles from '../ModalContent/modal.module.scss'
import Accordion from 'react-bootstrap/Accordion'

import { companyUpdateSearch } from '../../../../../../pages/api/companiesLite'
import { FloatingLabel, Form } from 'react-bootstrap'
import { showToast } from '../../../../../../Components/Common/Methods'
import RangeSlider from '../../../../../../Components/Common/rangeInput'
import { useRouter } from 'next/router'

function RoleInformation({ userData, data, handleClose, setLoading }: any) {
  const selectedRole = userData?.candidate_role
  const selectedAchievements = data[5]?.onboardingOption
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

  const [selectedOptions, setSelectedOptions] = React.useState<string[]>([])
  const [sliderValue, setSliderValue] = React.useState(
    userData?.min_experience_in_role || 0,
  )

  // useRef to track whether useEffect has already been executed
  const isMounted = useRef(false)

  // Set selected options based on userData, but only on initial render
  React.useEffect(() => {
    if (
      !isMounted.current &&
      userData &&
      userData.expected_focus_area &&
      options
    ) {
      const defaultSelections = userData.expected_focus_area.filter(
        (area: string) => options.some((option: any) => option.label === area),
      )
      setSelectedOptions(defaultSelections)
      isMounted.current = true // Set to true after initial render
    }
  }, [options])

  const handleCheckboxChange = (label: string) => {
    const isSelected = selectedOptions.includes(label)
    if (isSelected) {
      setSelectedOptions(
        selectedOptions.filter((option: string) => option !== label),
      )
    } else {
      if (selectedOptions.length < 3) {
        setSelectedOptions([...selectedOptions, label])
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

  const [min, setMin] = useState<any>(
    userData?.min_compensation / 1000000 || '',
  )
  const [max, setMax] = useState<any>(
    userData?.max_compensation / 1000000 || '',
  )

  const selectedRange = slider[0]
  const handleSliderChange = (value: any) => {
    setSliderValue(value)
  }

  const router = useRouter()

  const handleSubmit = () => {
    if (!min || !max) {
      setError('range is required')
      return
    } else if (+min > +max) {
      setError('max value should be greater than min value')
      return
    } else if (selectedOptions.length === 0) {
      setError('choices are required')
      return
    }
    const reqPayload: any = {
      search_id: userData._id,
      expected_focus_area: selectedOptions,
      work_experience: sliderValue,
      min_compensation: +min * 1000000,
      max_compensation: +max * 1000000,
    }
    setLoading(true)
    companyUpdateSearch(reqPayload)
      .then((res) => {
        if (res.data.success) {
          showToast(res.data.message, 'success')
          // handleClose()
          router.pathname.includes('matched')
            ? setTimeout(() => {
                router.reload()
              }, 400)
            : router.push('/companieslite/currentsearch')
        } else showToast('Something went wrong')
      })
      .catch((err) => showToast(err.message))
      .finally(() => setLoading(false))
  }

  const [isSliderOpen, setIsSliderOpen] = useState(false)

  const [error, setError] = useState('')

  return (
    <div className={`${styles.btn_btm_align} px-4`}>
      <Accordion flush className={styles.custom_accoirdion}>
        <Accordion.Item eventKey="0">
          <Accordion.Header
            onClick={() => setIsSliderOpen(isSliderOpen && !isSliderOpen)}
          >
            <p className="fs-18 fw-semibold">
              Your {userData?.candidate_role.match(/\((.*?)\)/)?.[1]} is
              expected to focus most on the following areas
            </p>
          </Accordion.Header>
          <Accordion.Body>
            <span className={styles.priority}>Prioritize up to 3 choices</span>
            {options &&
              options.map((item: any, index: number) => (
                <div
                  key={index}
                  className="d-flex gap-3 py-3 border-bottom fw-medium fs-18"
                >
                  <input
                    type="checkbox"
                    name="onboardingOption"
                    className={`${styles.checkbox_border_primary} fs-20 border-primary`}
                    value={item.label}
                    onChange={() => {
                      handleCheckboxChange(item.label)
                      setError('')
                    }}
                    checked={selectedOptions.includes(item.label)}
                    disabled={
                      selectedOptions.length === 3 &&
                      !selectedOptions.includes(item.label)
                    }
                  />
                  <div className={`${styles.custom_checkbox}`}></div>
                  {item.label}
                </div>
              ))}
          </Accordion.Body>
        </Accordion.Item>
        <Accordion.Item eventKey="1" className="border-bottom">
          <Accordion.Header
            onClick={() =>
              setTimeout(() => setIsSliderOpen(!isSliderOpen), 200)
            }
          >
            <p className="fs-18 fw-semibold">Work Experience Information</p>
          </Accordion.Header>
          <Accordion.Body className="border-bottom">
            <span className="fs-16 fw-semibold text-light-emphasis">
              Minimum years of work experience at a{' '}
              {userData?.candidate_role.match(/\((.*?)\)/)?.[1]} level
            </span>
            <div className="my-5 me-xl-8 pe-xl-8">
              {isSliderOpen && (
                <RangeSlider
                  min={parseInt(selectedRange.min)}
                  max={parseInt(selectedRange.max)}
                  value={sliderValue}
                  onChange={handleSliderChange}
                  unit={sliderValue > 1 ? 'years' : 'year'}
                />
              )}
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
            <span className="fs-16 fw-semibold text-light-emphasis">
              Total Compensation Range
            </span>
            <div className="row">
              <FloatingLabel
                controlId="floatingInput"
                label="Min (in Millions of dollars)"
                className="form-floating form-group customStyle col-md-6"
              >
                <Form.Control
                  type="number"
                  value={min}
                  onChange={(e) => {
                    setMin(e.target.value)
                    setError('')
                  }}
                />
              </FloatingLabel>
              <FloatingLabel
                controlId="floatingInput"
                label="Max (in Millions of dollars)"
                className="form-floating form-group customStyle col-md-6"
              >
                <Form.Control
                  type="number"
                  value={max}
                  onChange={(e) => {
                    setMax(e.target.value)
                    setError('')
                  }}
                />
              </FloatingLabel>
            </div>
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>
      {error && <p className="error">{error}</p>}
      <div className="d-flex justify-content-end p-md-4 gap-4">
        <button
          onClick={handleClose}
          className="act-btn act-border-pri-info px-5"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="act-btn act-btn-primary py-2"
          onClick={handleSubmit}
        >
          Save Changes
        </button>
      </div>
    </div>
  )
}

export default RoleInformation
