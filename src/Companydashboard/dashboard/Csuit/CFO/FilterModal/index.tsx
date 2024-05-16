import React, { useEffect, useRef, useState } from 'react'
import { CustomDropdown } from '../../../../../Components/customDropdown'
import { searchCompanyLocationData } from '../../../../../pages/api/companiesLite'
import Datafetch from '../../../../../Onboarding/DataFetching'

const FilterModal = ({
  isOpen,
  setFilterData,
  apiData,
  onClose,
  activeKey,
}: any) => {
  const [location, setLocation] = useState<any[]>([]) // Changed to initialize as empty array
  const [selectedIndustry, setSelectedIndustry] = useState<any>([]) // Changed to string type
  const [enteredYears, setEnteredYears] = useState<number | string>('')
  const modalRef = useRef<HTMLDivElement>(null)
  const [countries, setCountries] = useState([])

  useEffect(() => {
    searchCompanyLocationData().then((res: any) => {
      if (res?.data.success) {
        setCountries(res?.data?.data)
      } else {
        console.log('Failed to fetch company data')
      }
    })
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        onClose() // Close modal when clicking outside
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    } else {
      document.removeEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen, onClose])

  const { data } = Datafetch('c-level-leader')
  const options = data[1]?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({
      value: el.items.replaceAll(',', '').replaceAll(' ', '_'),
      label: el.items,
    }),
  )
  const locationState = countries?.map((el: any) => ({
    value: el.state,
    label: el.state,
  }))

  useEffect(() => {
    setSelectedIndustry([])
    setEnteredYears('')
    setLocation([])
  }, [activeKey])

  const applyFilters = () => {
    let filteredData = [...apiData] 
    if (selectedIndustry.length > 0) {
      filteredData = filteredData.filter((el: any) =>
        el.target_industry.includes(selectedIndustry[0].value),
      )
    }
    if (location.length > 0) {
      filteredData = filteredData.filter(
        (el: any) => el.location === location[0].value,
      )
    }
    if (enteredYears !== '') {
      filteredData = filteredData.filter(
        (el: any) => el.years_of_experience === enteredYears,
      )
    }
    setFilterData(filteredData) // Update filtered data
  }

  useEffect(() => {
    applyFilters()
  }, [selectedIndustry, location, enteredYears])

  return (
    <div
      ref={modalRef}
      className="filter-contect col-md-4"
      style={{
        position: 'absolute',
        zIndex: 1,
        backgroundColor: 'white',
        padding: '10px',
        borderRadius: '5px',
        boxShadow: '0px 4px 20px 0px rgba(0, 0, 0, 0.1)',
        top: '155px',
        left: '54%',
        display: isOpen ? 'block' : 'none',
        transform: 'translateX(25%)',
      }}
    >
      <div className="m-4">
        <label className="fw-semibold fs-20">Industry Sector</label>
        <CustomDropdown
          placeholder="Select Industry"
          values={selectedIndustry}
          onChange={(selected: any) => setSelectedIndustry(selected)}
          options={options}
        />
        <label className="fw-semibold fs-20">Location</label>
        <CustomDropdown
          placeholder="Select Location"
          values={location}
          onChange={(selected: any) => setLocation(selected)}
          options={locationState}
        />
        <label className="fw-semibold fs-20">Total work experience</label>
        <div className={`form-floating`}>
          <input
            value={enteredYears as number}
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
