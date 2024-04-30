import React, { useState, useMemo, useEffect } from 'react';
import { Col, Row } from 'react-bootstrap';
import JobRolesCard from '../JobRolesCard';
import { searchCompanyData } from '../../../pages/api/companiesLite';
import styles from '../../../JobPreferences/jobpreference.module.scss';

interface Step2Props {
  data: {
    title: string;
    onboardingOption: {
      acf_fc_layout: string;
      onboading_dropdown: { items: string }[];
    }[];
  };
  step2Selection: any[];
  onSelectChange: any;
}

const Step2: React.FC<Step2Props> = ({ data, onSelectChange, step2Selection }) => {
  const [jobRoles, setJobRoles] = useState<any[]>([]);
  const [searchText, setSearchText] = useState('');
  const [optionsData, setOptionsData] = useState<any[]>([]);

  // Update local state with selected job roles from props
  useEffect(() => {
    setJobRoles(step2Selection);
  }, [step2Selection]);

  // Memoize options array
  const options = useMemo(
    () =>
      data.onboardingOption[0].onboading_dropdown.map((option) => ({
        label: option.items,
        value: option.items,
      })),
    [data.onboardingOption]
  );

  const handleInputChange = (searchText: string) => {
    setSearchText(searchText);
    if (searchText.trim() !== '') {
      const reqBody = {
        searchtext: searchText,
      };
      searchCompanyData(reqBody).then((res: any) => {
        if (res?.data.success) {
          setOptionsData(res.data.data);
        } else {
          console.log('Failed to fetch company data');
        }
      });
    } else {
      setOptionsData([]);
    }
  };

  const handleSelectChange = (selectedValues: any[]) => {
    onSelectChange(selectedValues);
    setJobRoles(selectedValues);
  };

  const handleCheckboxToggle = (option: any) => {
    const isSelected = jobRoles.some((item) => item.value === option.value);
    const updatedOptions = isSelected
      ? jobRoles.filter((item) => item.value !== option.value)
      : [...jobRoles, option];
    setJobRoles(updatedOptions);
    onSelectChange(updatedOptions);
  };

  const handleAddNewOption = () => {
    if (searchText.trim() !== '' && !jobRoles.find((option) => option.value === searchText)) {
      const newOption = { label: searchText, value: searchText };
      setJobRoles([...jobRoles, newOption]);
      onSelectChange([...jobRoles, newOption]);
    }
    setSearchText('');
  };
console.log(handleSelectChange)
  return (
    <Row className="justify-content-between">
      <Col md={7}>
        <div className={styles.frm_sp}>
          <div>
            <h2>{data.title || 'Loading..'}</h2>
            <input
              type="text"
              id="filter"
              value={searchText}
              placeholder="Search for..."
              onChange={(e) => handleInputChange(e.target.value)}
              className={`${styles['input-mui']}`}
            />
            {optionsData.length > 0 && (
              <div className={`${styles['options-mui']}`}>
                {optionsData.map((element: any, index: number) => (
                  <div key={index}>
                    <input
                      className={`${styles['checkbox-mui']}`}
                      type="checkbox"
                      id={`option-${index}`}
                      value={element.name}
                      checked={jobRoles.some((item) => item.value === element.name)}
                      onChange={() => handleCheckboxToggle({ label: element.symbol, value: element.name })}
                    />
                    <label htmlFor={`option-${index}`}>{element.name} ({element.symbol})</label>
                  </div>
                ))}
              </div>
            )}
            {searchText.trim() !== '' && !optionsData.some((item) => item.name === searchText) && (
              <button className="btn btn-primary" onClick={handleAddNewOption}>
                Add
              </button>
            )}
          </div>
        </div>
      </Col>
      <Col md={5}>
        <JobRolesCard options={options} selectedOptions={jobRoles} fromStep2={false} />
      </Col>
    </Row>
  );
};

export default Step2;
