import React, { useState, useMemo } from 'react'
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
}
const Step1: React.FC<Step1Props> = ({ data }) => {
  const [jobRoles, setJobRoles] = useState<any[]>([])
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
  return (
    <Row className="justify-content-between">
      <Col md={7}>
        <div className={style.frm_sp}>
          <div>
            <h2>{data.title}</h2>
            <MultiSelect
              options={options}
              setSelectedvalues={setJobRoles}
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
