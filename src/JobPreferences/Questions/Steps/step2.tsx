import React, { useState } from 'react'
import style from '../../jobpreference.module.scss'
import { Col, Row } from 'react-bootstrap'
import MultiSelect from '../../../Components/customDropdown/MultiSelect'
import JobRolesCard from '../JobRolesCard'

const options = [
  { label: 'Google', value: 'Google' },
  { label: 'IBM', value: 'IBM' },
  { label: 'Amazon', value: 'Amazon' },
  { label: 'TCS', value: 'TCS' },
  { label: 'Terralogic', value: 'Terralogic' },
  { label: 'Infosys', value: 'Infosys' },
  { label: 'HCL', value: 'HCL' },
  { label: 'Cognizant', value: 'Cognizant' },
  { label: 'Wipro', value: 'Wipro' },
  { label: 'Americal Express', value: 'Americal Express' },
  { label: 'Figma', value: 'Figma' },
  { label: 'Adobe', value: 'Adobe' },
]

const Step2 = () => {
  const [jobRoles, setJobRoles] = useState<any[]>([])
  return (
    <Row className="justify-content-between">
      <Col md={7}>
        <div className={style.frm_sp}>
          <div>
            <h2>Companies I may want to work with</h2>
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
          fromStep={false}
        />
      </Col>
    </Row>
  )
}

export default Step2
