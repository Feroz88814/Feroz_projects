import React, { useState, useMemo, useEffect } from 'react'
import style from '../../jobpreference.module.scss'
import { Col, Row } from 'react-bootstrap'
import JobRolesCard from '../JobRolesCard'
import styles from '../../../JobPreferences/jobpreference.module.scss'
import { addNewCompany, searchCompanyList } from '../../../pages/api/dashboard'

interface Step2Props {
  data: {
    title: string
    onboardingOption: {
      acf_fc_layout: string
      onboading_dropdown: { items: string }[]
    }[]
  }
  step2Selection: any[]
  onSelectChange: any
}

const Step2: React.FC<Step2Props> = ({
  data,
  onSelectChange,
  step2Selection,
}) => {
  const [jobRoles, setJobRoles] = useState<any[]>([])
  const [optionsData, setOptionsData] = useState<any[]>()
  const [searchText, setSearchText] = useState<string>('')
  const [loading, setLoading] = useState(false)
  const [timeoutId, setTimeoutId] = useState<NodeJS.Timeout | null>(null)
  useEffect(() => {
    setJobRoles(step2Selection)
  }, [step2Selection])

  const options = useMemo(
    () =>
      data.onboardingOption[0].onboading_dropdown.map((option) => ({
        label: option.items,
        value: option.items,
      })),
    [data.onboardingOption],
  )

  const handleInputChange = (searchText: string) => {
    setSearchText(searchText)
    if (timeoutId) {
      clearTimeout(timeoutId)
    }
    const timeout = setTimeout(() => {
      setLoading(true)
      const reqBody = {
        searchtext: searchText,
      }
      searchCompanyList(reqBody).then((res: any) => {
        if (res?.data.success) {
          setLoading(false)
          setOptionsData(res.data.data.results)
        } else {
          console.log('Failed to fetch company data')
        }
      })
    }, 500)
    setTimeoutId(timeout)
  }

  const handleCheckboxToggle = (option: any) => {
    const optionObject = { label: option.label, value: option.label }
    const isSelected = jobRoles.some((item) => item.value === option.value)
    const updatedOptions = isSelected
      ? jobRoles.filter((item) => item.value !== option.value)
      : [...jobRoles, optionObject]
    setJobRoles(updatedOptions)
    onSelectChange(updatedOptions)
  }

  const addNewOption = (newOption: string) => {
    if (newOption && !options.find((opt) => opt.label === newOption)) {
      const newOptionObject = { label: newOption, value: newOption }
      const updatedOptions = [...options, newOptionObject]
      setJobRoles(updatedOptions)
      onSelectChange(updatedOptions)

      const reqBody = {
        name: newOption,
      }
      addNewCompany(reqBody).then((res: any) => {
        if (res?.data.success) {
          console.log('', res.data.success)
        } else {
          console.log('Failed to fetch company data')
        }
      })
    }
  }

  return (
    <Row className="justify-content-between">
      <Col md={7}>
        <div className={style.frm_sp}>
          <div>
            <h2>{data.title || 'Loading..'}</h2>
            <input
              type="text"
              id="filter"
              value={searchText}
              min={3}
              placeholder="Search for..."
              onChange={(e) => handleInputChange(e.target.value)}
              className={`${styles['input-mui']}`}
            />

            {loading ? (
              'Loading...'
            ) : (
              <div
                className={`${styles['options-mui']}`}
                style={{ padding: loading ? '5px' : '0px' }}
              >
                {optionsData?.map((item: any, index: number) => (
                  <div key={index} style={{ padding: '10px 0' }}>
                    <input
                      className={`${styles['checkbox-mui']}`}
                      type="checkbox"
                      id={`option-${index}`}
                      value={item.name}
                      checked={jobRoles.find(
                        (role) => role.label === item.symbol,
                      )}
                      onChange={() =>
                        handleCheckboxToggle({
                          label: item.symbol,
                          value: item.name,
                        })
                      }
                    />
                    <label htmlFor={`option-${index}`}>
                      {item.name} ({item.symbol})
                    </label>
                  </div>
                ))}
              </div>
            )}
          </div>
          {searchText.trim() && (
            <button
              onClick={() => addNewOption(searchText)}
              className={`${styles.act_stepNext} act-btn act-btn-primary fs-16 mt-0`}
            >
              Add
            </button>
          )}
        </div>
      </Col>
      <Col md={5}>
        <JobRolesCard
          options={options}
          selectedOptions={jobRoles}
          fromStep2={false}
        />
      </Col>
    </Row>
  )
}

export default Step2
