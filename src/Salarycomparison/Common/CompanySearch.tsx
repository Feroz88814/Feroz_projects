import React, { useState, useCallback, useEffect, useMemo, useRef } from 'react'
import { Card } from 'react-bootstrap'
import { Form } from 'formik'
import styles from '../../Salarycomparison/Common/Comparison.module.scss'
import searchImg from '../../../public/images/dashboard/search_icon.png'
import Image from 'next/image'
import { debounce } from 'lodash'
import { getCompaniesWithDesignation } from '../../pages/api/salaryComparison'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../stores/slices/configureStore'
import {
  setRoleErrorMsg,
  clearRoleErrorMsg,
} from '../../stores/slices/comparisonSlice'
import RoleErrorMessage from '../Common/RoleErrorMessage'
import WarningSign from '../../Components/Common/WarningSign'

interface CompanySearchProps {
  role: string
  selectedCompanies: string[]
  // eslint-disable-next-line no-unused-vars
  onCompaniesChange: (companies: string[]) => void
  searchValue: string
  // eslint-disable-next-line no-unused-vars
  onSearchChange: (value: string) => void
  onSearchClear: () => void
  title?: string
  disabled?: boolean
  currentSalaryCompanies?: string[]
  showCurrentSalaryHint?: boolean
}

// Helper function to bold matching text
const highlightMatchingText = (text: string, searchTerm: string) => {
  if (!searchTerm.trim()) return text

  const lowerText = text.toLowerCase()
  const lowerSearch = searchTerm.toLowerCase()
  const matchIndex = lowerText.indexOf(lowerSearch)

  if (matchIndex === -1) return text

  const beforeMatch = text.substring(0, matchIndex)
  const match = text.substring(matchIndex, matchIndex + searchTerm.length)
  const afterMatch = text.substring(matchIndex + searchTerm.length)

  return (
    <>
      {beforeMatch}
      <strong>{match}</strong>
      {afterMatch}
    </>
  )
}

const CompanySearch: React.FC<CompanySearchProps> = ({
  role,
  selectedCompanies,
  onCompaniesChange,
  searchValue,
  onSearchChange,
  onSearchClear,
  title = 'Select companies you want to compare with',
  disabled = false,
  currentSalaryCompanies = [],
  showCurrentSalaryHint,
}) => {
  const dispatch = useDispatch()
  const roleErrorMsg = useSelector(
    (state: RootState) => state.comparison.roleErrorMsg,
  )

  const [loading, setLoading] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [companyList, setCompanyList] = useState<string[]>([])
  const [showCompanyList, setShowCompanyList] = useState(false)
  
  const searchInputRef = useRef<HTMLInputElement>(null)
  const companyListRef = useRef<HTMLDivElement>(null)
  const checkboxesContainerRef = useRef<HTMLDivElement>(null)
  
  // Use refs to track state without causing re-renders
  const selectedCompaniesRef = useRef<string[]>(selectedCompanies)
  const currentCompanyListRef = useRef<string[]>([])
  const currentSearchValueRef = useRef<string>(searchValue)

  // Update refs when props change
  useEffect(() => {
    selectedCompaniesRef.current = selectedCompanies
  }, [selectedCompanies])

  useEffect(() => {
    currentCompanyListRef.current = companyList
  }, [companyList])

  useEffect(() => {
    currentSearchValueRef.current = searchValue
  }, [searchValue])

  // Fetch companies API - but don't update the list if it's already loaded
  const fetchCompanies = useCallback(
    async (role: string, search: string, showLoader: boolean = true) => {
      if (!role) {
        setCompanyList([])
        setShowCompanyList(false)
        return
      }
      try {
        if (showLoader) {
          setLoading(true)
        }
        dispatch(clearRoleErrorMsg())
        const cleanRole = role.match(/\(([^)]+)\)/)?.[1] || role
        
        const response = await getCompaniesWithDesignation(cleanRole, search)
        const companiesArray = response?.matching_companies || []

        if (response?.result === 0) {
          dispatch(
            setRoleErrorMsg(
              "Comparison for this role is not possible since we don't have enough companies. Please try another role.",
            ),
          )
          setCompanyList([])
          setShowCompanyList(false)
          return
        }
        
        // Only update company list if it's actually different
        setCompanyList(prev => {
          if (JSON.stringify(prev) === JSON.stringify(companiesArray)) {
            return prev // No change, return previous to prevent re-render
          }
          return companiesArray
        })
        
        if (companiesArray.length > 0) {
          setShowCompanyList(true)
        }
      } catch (error) {
        console.error('Error fetching companies:', error)
        setCompanyList([])
        setShowCompanyList(false)
      } finally {
        if (showLoader) {
          setLoading(false)
        }
      }
    },
    [dispatch],
  )

  const debouncedFetchCompanies = useMemo(
    () =>
      debounce(
        (role: string, search: string) => fetchCompanies(role, search, true),
        400,
      ),
    [fetchCompanies],
  )

  // Effects for initial load and role changes
  useEffect(() => {
    if (role) {
      fetchCompanies(role, searchValue, false)
    } else {
      setCompanyList([])
      setShowCompanyList(false)
    }
  }, [role])

  // Effect for search changes - but don't re-fetch if we already have companies
  useEffect(() => {
    if (role && searchValue) {
      debouncedFetchCompanies(role, searchValue)
    } else if (role && !searchValue && companyList.length === 0) {
      // Only fetch if we don't have any companies yet
      fetchCompanies(role, '', false)
    }
    // If search is cleared but we already have companies, do nothing
  }, [searchValue, role, debouncedFetchCompanies, fetchCompanies, companyList.length])

  // Click outside handler
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchInputRef.current && 
        !searchInputRef.current.contains(event.target as Node) &&
        companyListRef.current && 
        !companyListRef.current.contains(event.target as Node)
      ) {
        setShowCompanyList(false)
       onSearchClear()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  useEffect(() => {
    return () => {
      debouncedFetchCompanies.cancel()
    }
  }, [debouncedFetchCompanies])

  // Memoized filtered list - but we'll handle filtering manually in render
  const filteredCompanies = useMemo(() => {
    if (!searchValue) return companyList
    const lowerSearch = searchValue.toLowerCase()
    return companyList.filter((c) => c.toLowerCase().includes(lowerSearch))
  }, [companyList, searchValue])

  // Handle checkbox selection - NO RE-RENDER VERSION
  const handleCheckboxChange = useCallback((company: string) => {
    const currentSelected = selectedCompaniesRef.current
    const updatedCompanies = currentSelected.includes(company)
      ? currentSelected.filter((c: string) => c !== company)
      : [...currentSelected, company]

    // Update ref immediately
    selectedCompaniesRef.current = updatedCompanies
    
    // Update the checkbox in DOM directly (no React re-render)
    const checkbox = document.getElementById(`company-checkbox-${company}`) as HTMLInputElement
    if (checkbox) {
      checkbox.checked = updatedCompanies.includes(company)
    }
    
    // Update the tag display by forcing a minimal re-render
    onCompaniesChange(updatedCompanies)
    
    setShowCompanyList(true)
    if (searchInputRef.current) {
      searchInputRef.current.focus()
    }
  }, [onCompaniesChange])

  // Clear all selected companies
  const handleClearAll = useCallback(() => {
    // Uncheck all checkboxes in DOM
    if (checkboxesContainerRef.current) {
      const checkboxes = checkboxesContainerRef.current.querySelectorAll('input[type="checkbox"]')
      checkboxes.forEach(checkbox => {
        (checkbox as HTMLInputElement).checked = false
      })
    }
    
    selectedCompaniesRef.current = []
    onCompaniesChange([])
  }, [onCompaniesChange])

  // Handle search input change
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    onSearchChange(value)

    if (value && role) {
      setShowCompanyList(true)
    } else if (!value && role && companyList.length > 0) {
      setShowCompanyList(true)
    }
  }

  // Handle search focus
  const handleSearchFocus = () => {
    if (role && companyList.length > 0) {
      setShowCompanyList(true)
    } else if (role) {
      fetchCompanies(role, searchValue, false)
    }
  }

  // Handle search blur
  const handleSearchBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setTimeout(() => {
      const relatedTarget = e.relatedTarget as HTMLElement
      if (
        relatedTarget?.closest('.form-check') ||
        relatedTarget?.closest(`.${styles.removeButton}`) ||
        relatedTarget?.closest(`.${styles.selectedTag}`) ||
        (companyListRef.current && companyListRef.current.contains(relatedTarget))
      ) {
        return
      }
      if (!searchValue && selectedCompanies.length === 0) {
        setShowCompanyList(false)
      }
    }, 200)
  }

  // Clear search input - but don't hide the list
  const handleClearSearch = () => {
    onSearchClear()
    if (searchInputRef.current) {
      searchInputRef.current.focus()
    }
    // Don't re-fetch companies when clearing search - keep the current list
    setShowCompanyList(true)
  }

  // Remove tag handler
  const handleRemoveTag = useCallback((company: string) => {
    handleCheckboxChange(company)
  }, [handleCheckboxChange])

  // Render checkboxes manually to avoid React re-renders
  const renderCheckboxes = () => {
    const companiesToShow = searchValue ? filteredCompanies : companyList
    
    return companiesToShow.map((company, index) => {
      const isSelected = selectedCompanies.includes(company)
      const isMaxReached = selectedCompanies.length >= 10 && !isSelected

      return (
        <div
          key={`${company}-${index}`}
          className="d-flex align-items-center border-bottom py-2"
          style={{
            minHeight: '44px', // Fixed height to prevent layout shifts
            display: 'block' // Ensure consistent display
          }}
        >
          <div className="form-check w-100">
            <input
              type="checkbox"
              id={`company-checkbox-${company}`}
              className="form-check-input"
              defaultChecked={isSelected}
              onChange={() => handleCheckboxChange(company)}
              disabled={loading || isMaxReached}
              style={{ 
                transform: 'scale(1.2)',
                marginRight: '10px'
              }}
            />
            <label 
              htmlFor={`company-checkbox-${company}`}
              className="form-check-label"
           
            >
              {highlightMatchingText(company, searchValue)}
            </label>
          </div>
        </div>
      )
    })
  }

  return (
    <>
      {/* MAIN SEARCH CARD */}
      <Card
        className={`mt-4 p-4 pb-3 border-0 rounded-0 ${styles.form_card_box}`}
      >
        <h4 className="fw-semibold fs-24">
          {title}{' '}
          <WarningSign
            message="Select minimum of 6 companies for comparison."
            placement="bottom"
          />
        </h4>

        <h6 className="fs-18 subtitle text-secondary">
          You must <strong>select</strong> a minimum of <strong>06</strong>{' '}
          companies for the comparison.
          {showCurrentSalaryHint &&
            currentSalaryCompanies &&
            currentSalaryCompanies.length > 0 && (
              <div className="mt-2 linearheading_act-textgradient--slide__pJA7Q fs-14">
                <i className="bi bi-info-circle me-1"></i>
                Companies from your Current Salary are pre-selected. You can
                modify this list.
              </div>
            )}
        </h6>

        <Card.Body className="ps-0">
          <Form className="myaccount_form row account_mb_padding">
            <div
              className={`form-floating form-group col-md-12 ${styles.searchWrapper}`}
            >
              <div className="position-absolute start-0 ms-3">
                <Image
                  src={searchImg}
                  alt="Search Icon"
                  className="mt-4"
                  width={20}
                  height={20}
                />
              </div>

              {/* Clear button when there's text */}
              {searchValue && (
                <div className="position-absolute end-0 me-3">
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    className="btn btn-link p-0 mt-4 text-muted"
                    style={{ border: 'none', background: 'none' }}
                  >
                    <i className="bi bi-x-lg"></i>
                  </button>
                </div>
              )}

              <input
                ref={searchInputRef}
                type="text"
                className={`form-control act-border-gray fs-20 ${styles.searchInput}`}
                name="companySearch"
                autoComplete="off"
                value={searchValue}
                placeholder=" "
                onChange={handleSearchChange}
                onFocus={handleSearchFocus}
                onBlur={handleSearchBlur}
                disabled={!role || disabled}
                style={{ 
                  paddingLeft: '2.5rem',
                  paddingRight: searchValue ? '2.5rem' : '1rem'
                }}
              />

              <label className="form-label fs-16 mt-2 mx-4">
                Search companies <span className="text-danger">*</span>
              </label>

              {/* Selected Companies Tags */}
              {selectedCompanies.length > 0 && (
                <div
                  className={`mt-3 d-flex flex-wrap gap-3 ${styles.main_tag}`}
                >
                  {(expanded
                    ? selectedCompanies
                    : selectedCompanies.slice(0, 5)
                  ).map((company: string) => (
                    <span key={company} className={styles.selectedTag}>
                      <span className={styles.label}>{company}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveTag(company)}
                        className={styles.removeButton}
                      >
                        ✕
                      </button>
                    </span>
                  ))}
                  {selectedCompanies.length > 5 && !expanded && (
                    <span
                      onClick={() => setExpanded(true)}
                      className="mt-2 text-muted fw-semibold"
                      style={{ cursor: 'pointer' }}
                    >
                      +{selectedCompanies.length - 5}
                    </span>
                  )}
                  {expanded && selectedCompanies.length > 5 && (
                    <div className="d-flex align-items-center gap-2">
                      <span
                        onClick={() => setExpanded(false)}
                        className="text-primary-emphasis fw-bold"
                        style={{ cursor: 'pointer' }}
                      >
                        Show less
                      </span>
                      <span className="fw-bold text-body-tertiary">|</span>
                      <span
                        onClick={handleClearAll}
                        className="text-primary-emphasis fw-bold"
                        style={{ cursor: 'pointer' }}
                      >
                        Clear all
                      </span>
                    </div>
                  )}
                </div>
              )}

              {roleErrorMsg && <RoleErrorMessage message={roleErrorMsg} />}
            </div>
          </Form>
        </Card.Body>
      </Card>

      {/* SECOND CARD — company list results */}
      {showCompanyList && role && (
        <Card
          ref={companyListRef}
          className={`mt-3 p-3 border-0 rounded-0 w-50 ${styles.form_card_box}`}
          style={{ 
            minHeight: '300px', // Fixed height
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {loading ? (
            <p className="text-muted fs-14 mb-3">Loading companies...</p>
          ) : (
            <>
              {selectedCompanies.length >= 10 ? (
                <p className="text-muted fs-14 mb-3">
                  You have reached the maximum limit of 10 companies.
                </p>
              ) : (
                <p className="text-muted fs-14 mb-1">
                  We have {searchValue ? filteredCompanies.length : companyList.length} companies based on the
                  selected role
                  {searchValue && ` matching "${searchValue}"`}
                </p>
              )}

              <div 
                ref={checkboxesContainerRef}
                className="d-flex flex-column gap-2"
                style={{
                  position: 'relative',
                  minHeight: '200px' // Fixed container height
                }}
              >
                {renderCheckboxes()}
              </div>
            </>
          )}
        </Card>
      )}
    </>
  )
}

export default CompanySearch