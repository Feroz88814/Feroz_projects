import React, { useState, useMemo, useEffect } from 'react'
import style from '../../jobpreference.module.scss'
import { Col, Row } from 'react-bootstrap'
import MultiSelect from '../../../Components/customDropdown/MultiSelect'
import JobRolesCard from '../JobRolesCard'

interface Step1Props {
  data: {
    title: string
    onboardingOption: {
      acf_fc_layout: string
      onboading_dropdown: { items: string }[]
    }[]
  }
  selectedJobRoles: any[] // Prop to receive selected job roles from parent component
  onSelectChange: any
}

const Step1: React.FC<Step1Props> = ({
  data,
  selectedJobRoles,
  onSelectChange,
}) => {
  const [jobRoles, setJobRoles] = useState<any[]>([])

  useEffect(() => {
    setJobRoles(selectedJobRoles) // Update local state with selected job roles from props
  }, [selectedJobRoles])

  const options = useMemo(
    () =>
      data.onboardingOption[0].onboading_dropdown.map((option) => {
        const matchResult = option.items.match(/(.+)\s+\(([^)]+)\)/)
        return {
          label: matchResult ? matchResult[0] : option.items, // Full job title
          value: matchResult ? matchResult[2] : option.items, // Abbreviation
        }
      }),
    [data.onboardingOption],
  )

  const handleSelectChange = (selectedValues: any[]) => {
    console.log('--31--', selectedValues)
    setJobRoles(selectedValues)
    onSelectChange(selectedValues) // Pass selected values to parent component
  }
console.log(jobRoles,"jjjjjj")

  return (
    <Row className="justify-content-between">
      <Col md={7}>
        <div className={style.frm_sp}>
          <div>
            <h2>{data.title || 'Loading..'}</h2>
            <MultiSelect
              options={options}
              setSelectedvalues={handleSelectChange}
              selectedvalues={jobRoles}
            />
          </div>
        </div>
      </Col>
      <Col md={5}>
        <JobRolesCard
          options={options}
          selectedOptions={jobRoles}
          fromStep={true}
        />
      </Col>
    </Row>
  )
}

export default Step1
