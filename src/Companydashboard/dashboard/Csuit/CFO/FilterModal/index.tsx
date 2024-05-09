import React, { FC, useEffect, useRef, useState } from 'react'
import { CustomDropdown } from '../../../../../Components/customDropdown'
import { searchCompanyLocationData } from '../../../../../pages/api/companiesLite'
import Datafetch from '../../../../../Onboarding/DataFetching'

interface FilterModalProps {
  isOpen: boolean
  // eslint-disable-next-line react-hooks/exhaustive-deps
  onClose: () => void
  // eslint-disable-next-line react-hooks/exhaustive-deps
  filterData: any[]
  // eslint-disable-next-line react-hooks/exhaustive-deps, no-unused-vars
  onFilter: (filteredData: any[]) => void
}

const FilterModal: FC<FilterModalProps> = ({
  isOpen,
  onFilter,
  filterData,
  onClose,
}) => {
  const [location, setLocation] = useState<any[]>([]) // Changed to initialize as empty array
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null) // Changed to string type
  const [enteredYears, setEnteredYears] = useState<number>(0)
  const modalRef = useRef<HTMLDivElement>(null)
  const [filteredResults, setFilteredResults] = useState<any[]>(filterData)
  console.log(filteredResults, 'filteredResults')
  useEffect(() => {
    searchCompanyLocationData().then((res: any) => {
      if (res?.data.success) {
        setLocation(res?.data?.data)
      } else {
        console.log('Failed to fetch company data')
      }
    })
  }, [])

  useEffect(() => {
    const applyFilters = () => {
      const filteredData =
        filterData &&
        filterData
          .filter(filterByIndustry)
          .filter(filterByLocation)
          .filter(filterByYears)
      onFilter(filteredData)
      setFilteredResults(filteredData)
    }

    applyFilters()
  }, [selectedIndustry, location, enteredYears, filterData])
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

  const filterByIndustry = (item: any) => {
    return !selectedIndustry || item.target_industry.includes(selectedIndustry)
  }

  const filterByLocation = (item: any) => {
    return (
      location.length === 0 ||
      location.some((loc: any) => loc.value === item.location)
    )
  }

  const filterByYears = (item: any) => {
    return enteredYears === 0 || item.years_of_experience === enteredYears
  }

  const { data } = Datafetch('c-level-leader')
  const options = data[1]?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({
      value: el.items.replaceAll(',', '').replaceAll(' ', '_'),
      label: el.items,
    }),
  )
  const locationState = location?.map((el: any) => ({
    value: el.state,
    label: el.state,
  }))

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
        transform:'translateX(25%)' ,
      }}
    >
      <div className="m-4">
        <label className="fw-semibold fs-20">Industry Sector</label>
        <CustomDropdown
          placeholder="Select Industry"
          values={
            selectedIndustry
              ? [{ value: selectedIndustry, label: selectedIndustry }]
              : []
          } // Changed to pass an array
          onChange={(selected: any) =>
            setSelectedIndustry(selected[0]?.value || null)
          } // Changed to handle null value
          options={options}
        />
        <label className="fw-semibold fs-20">Location</label>
        <CustomDropdown
          placeholder="Select Location"
          values={location}
          onChange={(selected: any) => setLocation(selected || [])} // Changed to handle empty array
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
