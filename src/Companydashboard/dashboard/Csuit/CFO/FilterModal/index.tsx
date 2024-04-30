import React, { FC, useEffect, useRef, useState } from 'react'
import { CustomDropdown } from '../../../../../Components/customDropdown'
import Datafetch from '../../../../../Onboarding/DataFetching'
import { searchCompanyLocationData } from '../../../../../pages/api/companiesLite'

interface FilterModalProps {
  isOpen: boolean
  onClose: () => void
  filterData: any
  onFilter?: any
}

const FilterModal: FC<FilterModalProps> = ({ isOpen, onClose, filterData, onFilter }) => {

  console.log(filterData)
  const [location, setLocation] = useState<any>()

  const [selectedIndustry, setSelectedIndustry] = useState<any>()
  const [enteredYears, setEnteredYears] = useState<number>(0)


  useEffect(() => {
    searchCompanyLocationData().then((res: any) => {
      if (res?.data.success) {
        setLocation(res?.data?.data);
      } else {
        console.log('Failed to fetch company data')
      }
    })
  }, [])
  const modalRef = useRef<HTMLDivElement>(null)
  const { data } = Datafetch('c-level-leader')
  const [filteredResults, setFilteredResults] = useState<any[]>(filterData);
  useEffect(() => {
    console.log("Selected Industry:", selectedIndustry);
    console.log("Selected Location:", location);
    console.log("Entered Years:", enteredYears);

    console.log(onFilter)
    const filteredData = filterData.filter((item: any) => {
      const industryMatch = !selectedIndustry || item.target_industry.includes(selectedIndustry);
      const locationMatch = !location || location === item.location;
      const yearsMatch = enteredYears === 0 || item.years_of_experience === enteredYears;

      console.log("Item:", item);
      console.log("Industry Match:", industryMatch);
      console.log("Location Match:", locationMatch);
      console.log("Years Match:", yearsMatch);

      return industryMatch && locationMatch && yearsMatch;
    });

    console.log("Filtered Data:", filteredData);

    setFilteredResults(filteredData);
  }, [selectedIndustry, location, enteredYears]);

  useEffect(() => {
    console.log("Selected Industry:", selectedIndustry);
    console.log("Selected Location:", location);
    console.log("Entered Years:", enteredYears);
  }, [selectedIndustry, location, enteredYears]);


  console.log(selectedIndustry, enteredYears, filteredResults, "select")
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleOutsideClick)
    } else {
      document.removeEventListener('mousedown', handleOutsideClick)
    }

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
    }
  }, [isOpen, onClose])

  const modalStyle: React.CSSProperties = {
    position: 'absolute',
    zIndex: 1,
    backgroundColor: 'white',
    padding: '10px',
    borderRadius: '5px',
    boxShadow: '0px 4px 20px 0px rgba(0, 0, 0, 0.1)',
    top: '17%',
    left: '48%',
    display: isOpen ? 'block' : 'none', // Use CSS to hide/show modal
  }
  const options = data[1]?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({ value: el.items, label: el.items })
  );
  const locationState = location?.map(
    (el: any) => ({ value: el.state, label: el.state })
  );
  return (
    <div ref={modalRef} className="filter-contect col-md-4" style={modalStyle}>
      <div className="m-4">
        <label className="fw-semibold fs-20">Industry Sector</label>
        <CustomDropdown
          placeholder="Select Industry"
          values={selectedIndustry}
          onChange={(selected: any) => setSelectedIndustry(selected[0].value)}
          options={options}
        />
        <label className="fw-semibold fs-20">Location</label>
        <CustomDropdown
          placeholder="Select Location"
          values={location}
          onChange={(selected: any) => {
            console.log(selected);
            const selectedValue = selected;
            setLocation(selectedValue);
          }}
          options={locationState}
        />
        <label className="fw-semibold fs-20">Total work experience</label>
        <div className={`form-floating`}>
          <input
            type="number"
            className="form-control"
            autoComplete="off"
            placeholder=" "
            onChange={(e: any) => setEnteredYears(parseInt(e.target.value))}
          />
          <label htmlFor="no_of_years" className="form-label">
            Enter number of years
          </label>

        </div>

      </div>
    </div>
  )
}

export default FilterModal
