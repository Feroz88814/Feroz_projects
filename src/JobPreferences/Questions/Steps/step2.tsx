import React, { useState, useMemo, useEffect } from 'react'
import style from '../../jobpreference.module.scss'
import { Col, Row } from 'react-bootstrap'
import JobRolesCard from '../JobRolesCard'
import { searchCompanyData } from '../../../pages/api/companiesLite'
import styles from '../../../JobPreferences/jobpreference.module.scss'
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
  onSelectChange: any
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
  const [optionsData, setOptionsData] = useState<any[]>();
  const handleInputChange = (searchText: string) => {
    const reqBody = {
      searchtext: searchText,
    };
    searchCompanyData(reqBody).then((res: any) => {
      if (res?.data.success) {
        setOptionsData(res.data.data);
      } else {
        console.log("Failed to fetch company data");
      }
    });
  };

  // Function to handle select change
  // const handleSelectChange = (selectedValues: any[]) => {
  //   onSelectChange(selectedValues);
  //   setJobRoles(selectedValues);
  // };


  const handleCheckboxToggle = (option: any) => {
    const optionObject = { label: option.label, value: option.label };
    const isSelected = jobRoles.some((item) => item.value === option.value);
    const updatedOptions = isSelected
      ? jobRoles.filter((item) => item.value !== option.value)
      : [...jobRoles, optionObject];
    setJobRoles(updatedOptions);
    onSelectChange(updatedOptions);
  };


  console.log(jobRoles, "jobRoles");
  const optionns = optionsData && optionsData[0]?.results.flatMap((item: any) => ({
    label: item.symbol,
    value: item.name,
  }));

  console.log(optionns, "aaaaa")
  return (
    <Row className="justify-content-between">
      <Col md={7}>
        <div className={style.frm_sp}>
          <div>
            <h2>{data.title || 'Loading..'}</h2>
            {/* <MultiSelect
              options={options}
              setSelectedvalues={handleSelectChange}
              selectedvalues={jobRoles}
            /> */}
            <input
              type="text"
              id="filter"
              value={jobRoles.map(option => option.label).join(', ')}
              placeholder="Search for..."

              onChange={(e) => handleInputChange(e.target.value)}
              className={`${styles['input-mui']}`}
            />

            {optionsData && (
              <div className={`${styles['options-mui']}`}>
                {optionns.map((element: any, index: number) => (
                  <div key={index}>
                    <input
                      className={`${styles['checkbox-mui']}`}
                      type="checkbox"
                      id={`option-${index}`}
                      value={element}
                      checked={jobRoles.includes(element.label)}
                      onChange={() => handleCheckboxToggle(element)}
                    />
                    <label htmlFor={`option-${index}`}>{element.value} ({element.label})</label>
                  </div>
                ))}
              </div>
            )}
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
