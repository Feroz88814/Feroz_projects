import React, { useState, useMemo, useEffect } from 'react'
import style from '../../jobpreference.module.scss'
import { Col, Row } from 'react-bootstrap'
import JobRolesCard from '../JobRolesCard'
import DynamicCompaniesList from '../../../Components/DynamicCompaniesList'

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
  defaultCompanies?: any
}

const Step2: React.FC<Step2Props> = ({
  data,
  onSelectChange,
  step2Selection,
  defaultCompanies,
}) => {
  const [jobRoles, setJobRoles] = useState<any[]>([])
  // const [optionsData, setOptionsData] = useState<any[]>()
  // const [searchText, setSearchText] = useState<string>('')
  // const [loading, setLoading] = useState(false)
  // const [timeoutId, setTimeoutId] = useState<NodeJS.Timeout | null>(null)
  const [companyName, setCompanyName] = useState<any>()
  useEffect(() => {
    setJobRoles(step2Selection)
    setCompanyName(step2Selection)
  }, [step2Selection])

  useEffect(() => {
    const defaultOptions = defaultCompanies?.map((option: any) => {
      return {
        label: option.value || option, // Full job title
        value: option.value || option.trim(), // Abbreviation
      }
    })
    setJobRoles(defaultOptions)
    onSelectChange(defaultOptions)
    setCompanyName(defaultOptions)
  }, [defaultCompanies])

  const options = useMemo(
    () =>
      data.onboardingOption[0].onboading_dropdown.map((option) => ({
        label: option?.items,
        value: option?.items?.trim(),
      })),
    [data.onboardingOption],
  )

  const handleSelectChange = (selectedValues: any[]) => {
    setJobRoles(selectedValues)
    onSelectChange(selectedValues)
    setCompanyName(selectedValues)
  }
  return (
    <Row className="justify-content-between">
      <Col md={7}>
        <>
          <div className={style.frm_sp}>
            <h2>{data.title || 'Loading..'}</h2>
            <DynamicCompaniesList
              values={companyName}
              setValues={setCompanyName}
              setSelectedvalues={handleSelectChange}
            />
          </div>
        </>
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
