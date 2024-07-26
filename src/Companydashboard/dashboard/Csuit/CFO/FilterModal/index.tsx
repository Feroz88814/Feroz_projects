import React, { useEffect, useRef, useState } from 'react'
import { CustomDropdown } from '../../../../../Components/customDropdown'
import { searchCompanyLocationData } from '../../../../../pages/api/companiesLite'
import Datafetch from '../../../../../Onboarding/DataFetching'
import styles from '../../../dashboard.module.scss'

const FilterModal = ({
  isOpen,
  setFilterData,
  apiData,
  onClose,
  activeKey,
}: any) => {
  const [location, setLocation] = useState<any[]>([]) // Changed to initialize as empty array
  const [selectedIndustry, setSelectedIndustry] = useState<any>([]) // Changed to string type
  const [enteredYears, setEnteredYears] = useState<any | string>('')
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
    if (enteredYears !== '' && !isNaN(enteredYears)) {
      filteredData = filteredData.filter(
        (el: any) => el.years_of_experience === enteredYears,
      )
    }
    setFilterData(filteredData)
  }

  useEffect(() => {
    applyFilters()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedIndustry, location, enteredYears])

  return (
    <div
      ref={modalRef}
      className={`${styles['filter-modal']} filter-contect col-md-4`}
      style={{
        display: isOpen ? 'block' : 'none',
      }}
    >
      <div className="m-4 text-start">
        <div className="my-2">
          <label className="fw-semibold fs-20">Industry Sector</label>
          <CustomDropdown
            placeholder="Select Industry"
            values={selectedIndustry}
            onChange={(selected: any) => setSelectedIndustry(selected)}
            options={options}
          />
        </div>
        <div className="my-2">
          <label className="fw-semibold fs-20">Location</label>
          <CustomDropdown
            placeholder="Select Location"
            values={location}
            onChange={(selected: any) => setLocation(selected)}
            options={locationState}
          />
        </div>
        <div className="my-2">
          <label className="fw-semibold fs-20">
            Total experience in the role
          </label>
          <div className={`form-floating`}>
            <input
              value={enteredYears as number}
              type="number"
              className="form-control"
              autoComplete="off"
              placeholder=" "
              onChange={(e: any) => setEnteredYears(parseInt(e.target.value))}
            />
            <label
              htmlFor="no_of_years"
              className="form-label p-0"
              style={{ top: '12px' }}
            >
              Enter number of years
            </label>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FilterModal
