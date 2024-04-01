import React, { useState, useMemo, useEffect } from 'react'
import style from '../../jobpreference.module.scss'
import { Col, Row } from 'react-bootstrap'
import MultiSelect from '../../../Components/customDropdown/MultiSelect'
import JobRolesCard from '../JobRolesCard'

interface Step2Props {
  data: {
    title: string
    onboardingOption: {
      acf_fc_layout: string
      onboading_dropdown: { items: string }[]
    }[]
  }
  // eslint-disable-next-line no-unused-vars
  step2Selection: any[]
  onSelectChange: (selectedValues: any[]) => void
}

const Step2: React.FC<Step2Props> = ({
  data,
  onSelectChange,
  step2Selection,
}) => {
  const [jobRoles, setJobRoles] = useState<any[]>([])

  // Memoize options array
  useEffect(() => {
    setJobRoles(step2Selection) // Update local state with selected job roles from props
  }, [step2Selection])
  const options = useMemo(
    () =>
      data.onboardingOption[0].onboading_dropdown.map((option) => ({
        label: option.items,
        value: option.items,
      })),
    [data.onboardingOption],
  )
  const handleSelectChange = (selectedValues: any[]) => {
    onSelectChange(selectedValues)
    setJobRoles(selectedValues) // Callback to parent component
  }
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
          fromStep2={false}
        />
      </Col>
    </Row>
  )
}

export default Step2
