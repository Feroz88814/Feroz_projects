import React, { useRef, useState } from 'react'
import styles from '../ModalContent/modal.module.scss'
import Accordion from 'react-bootstrap/Accordion'

import { companyUpdateSearch } from '../../../../../../pages/api/companiesLite'
import { FloatingLabel, Form } from 'react-bootstrap'
import {
  showToast,
  useWindowSize,
} from '../../../../../../Components/Common/Methods'
import RangeSlider from '../../../../../../Components/Common/rangeInput'
import axios from 'axios'
import { base_url } from '../../../../../../pages/api/base'

function RoleInformation({ userData, data, handleClose, setLoading }: any) {
  const [dataSuccessor, setDataSuccessor] = useState<any>()
  React.useEffect(() => {
    if (userData?.candidate_type === 'c-suite-successor') {
      axios
        .post(base_url + '/csute-onboarding', {
          csutes: ['c-level-successor'],
        })
        .then((response: any) => {
          const findOptions: any = response?.data?.data?.filter(
            (itm: any) => itm.keyAttr === 'my-direct-manager-is',
          )?.[0]?.onboardingOption?.[1]?.multilevel_dropdown
          setDataSuccessor(findOptions)
        })
    }
  }, [])

  const getMainOptionsForSubOption = (subOptionName: any) => {
    return (dataSuccessor &&
      dataSuccessor
        .filter((mainOption: any) =>
          mainOption.sub_options.some(
            (sub: { sub_options: any }) =>
              sub.sub_options === subOptionName?.trim(),
          ),
        )
        .map((mainOption: { main_option: any }) => mainOption.main_option))?.[0]
  }

  const selectedRole =
    userData?.candidate_type !== 'c-suite-successor'
      ? userData?.candidate_role
      : getMainOptionsForSubOption(userData?.candidate_role)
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

  const isMounted = useRef(false)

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
      isMounted.current = true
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

  const handleSubmit = () => {
    if (
      !parseFloat(min) ||
      parseFloat(min) < 0 ||
      !parseFloat(max) ||
      parseFloat(max) < 0
    ) {
      setError('Invalid compensation range')
      return
    } else if (+min > +max) {
      setError('Max value should be greater than min value')
      return
    } else if (selectedOptions.length === 0) {
      setError('choices are required')
      return
    }
    const reqPayload: any = {
      search_id: userData._id,
      expected_focus_area: selectedOptions,
      min_experience_in_role: sliderValue,
      min_compensation: +min * 1000000,
      max_compensation: +max * 1000000,
    }
    setLoading(true)
    handleClose()
    companyUpdateSearch(reqPayload)
      .then((res) => {
        if (res.data.success) {
          showToast('Preferences are updated', 'success')
          const link = `/companieslite/matched/${res?.data?.data?.[0]?.candidate_type}/${res?.data?.data?.[0]?._id}`
          window.location.href = link
        } else showToast('Something went wrong')
      })
      .catch((err) => showToast(err.message))
      .finally(() => setLoading(false))
  }

  const [isSliderOpen, setIsSliderOpen] = useState(false)

  const [error, setError] = useState('')
  const { width } = useWindowSize()
  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold

  return (
    <div style={!isDesktop ? { height: '900px' } : {}}>
      <div className={`${styles.btn_btm_align} px-3`}>
        <Accordion flush className={styles.custom_accoirdion}>
          <Accordion.Item eventKey="0">
            <Accordion.Header
              onClick={() => setIsSliderOpen(isSliderOpen && !isSliderOpen)}
            >
              <p className="fs-18 fw-semibold">
                Your{' '}
                {userData?.candidate_type !== 'c-suite-successor'
                  ? userData?.candidate_role.match(/\((.*?)\)/)?.[1]
                  : userData?.candidate_role}{' '}
                is expected to focus most on the following areas
              </p>
            </Accordion.Header>
            <Accordion.Body className="px-2">
              <span className={styles.priority}>
                Prioritize up to 3 choices
              </span>
              {options &&
                options.map((item: any, index: number) => (
                  <div
                    key={index}
                    className={`${styles.bdrBtn} d-flex gap-3 py-3 border-bottom fw-medium fs-18`}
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
            <Accordion.Body className="border-bottom px-0">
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
        <div className="d-flex justify-content-end p-md-4 gap-2 mt-4">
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
            disabled={error ? true : false}
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  )
}

export default RoleInformation
