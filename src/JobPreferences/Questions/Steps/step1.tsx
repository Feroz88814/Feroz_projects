import React, { useState } from 'react'
import style from '../../jobpreference.module.scss'
import { Col, Row } from 'react-bootstrap'
import MultiSelect from '../../../Components/customDropdown/MultiSelect'
import JobRolesCard from '../JobRolesCard'

const options = [
  { label: 'CTO', value: 'CTO' },
  { label: 'GC', value: 'GC' },
  { label: 'CXO', value: 'CXO' },
  { label: 'CDO', value: 'CDO' },
  { label: 'CHRO', value: 'CHRO' },
  { label: 'CSO', value: 'CSO' },
  { label: 'CDO', value: 'CzO' },
  { label: 'CEO', value: 'CEO' },
  { label: 'CIO', value: 'CIO' },
  { label: 'CFO', value: 'CFO' },
  { label: 'CMO', value: 'CMO' },
  { label: 'CCO', value: 'CCO' },
  { label: 'CPO', value: 'CPO' },
  { label: 'CAO', value: 'CAO' },
  { label: 'CGO', value: 'CGO' },
]
interface Step1Props {
  fromStep: boolean // Add fromStep1 prop to Step1Props interface
}
const Step1: React.FC<Step1Props> = ({ fromStep }) => {
  const [jobRoles, setJobRoles] = useState<any[]>([])

  return (
    <Row className="justify-content-between">
      <Col md={7}>
        <div className={style.frm_sp}>
          <div>
            <h2>Job role I am interested in</h2>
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
          fromStep={fromStep}
        />
      </Col>
    </Row>
  )
}

export default Step1
