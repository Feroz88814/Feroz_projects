import React, { useState, useCallback, useEffect, useMemo, useRef } from 'react'
import { Card } from 'react-bootstrap'
import { Form } from 'formik'
import styles from '../../Salarycomparison/Common/Comparison.module.scss'
import searchImg from '../../../public/images/SalaryComparison/Svg/Search.svg'
import Image from 'next/image'
import { debounce } from 'lodash'
import { getCompaniesWithDesignation } from '../../pages/api/salaryComparison'
import WarningSign from '../../Components/Common/WarningSign'
import RoleErrorMessage from './RoleErrorMessage'

interface CompanySearchProps {
  role: string
  selectedCompanies: string[]
  // eslint-disable-next-line no-unused-vars
  onCompaniesChange: (companies: string[]) => void
  title?: string
  disabled?: boolean
  currentSalaryCompanies?: string[]
  showCurrentSalaryHint?: boolean
}

const CompanySearch: React.FC<CompanySearchProps> = ({
  role,
  selectedCompanies,
  onCompaniesChange,
  title = 'Select companies you want to compare with',
  disabled = false,
  currentSalaryCompanies = [],
  showCurrentSalaryHint,
}) => {
  const [loading, setLoading] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [showCompanyList, setShowCompanyList] = useState(false)
  const [searchValue, setSearchValue] = useState('')
  const [companyOptions, setCompanyOptions] = useState<string[]>([])
  const [roleErrorMsg, setRoleErrorMsg] = useState<string>('')

  // Refs
  const searchInputRef = useRef<HTMLInputElement>(null)
  const companyListCardRef = useRef<HTMLDivElement>(null)
  const hideTimeoutRef = useRef<NodeJS.Timeout>()
  const cacheRef = useRef<Map<string, string[]>>(new Map())

  // Clear hide timeout on unmount
  useEffect(() => {
    return () => {
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current)
      }
    }
  }, [])

  // Click outside handler to hide list and clear search
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement

      // Check if click is outside search input and company list
      const isOutsideSearch =
        searchInputRef.current && !searchInputRef.current.contains(target)
      const isOutsideCompanyList =
        companyListCardRef.current &&
        !companyListCardRef.current.contains(target)
      const isClickingSelectedTag =
        target.closest(`.${styles.selectedTag}`) ||
        target.closest(`.${styles.removeButton}`) ||
        target.closest(`.${styles.showMore}`)

      if (isOutsideSearch && isOutsideCompanyList && !isClickingSelectedTag) {
        setShowCompanyList(false)
        setSearchValue('') // Clear search value
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  // Fetch companies function
  const fetchCompanies = useCallback(
    async (roleToFetch: string, search: string = '') => {
      if (!roleToFetch) {
        setCompanyOptions([])
        setRoleErrorMsg('')
        return
      }

      const cacheKey = `${roleToFetch}-${search}`
      if (cacheRef.current.has(cacheKey)) {
        const cached = cacheRef.current.get(cacheKey)!
        setCompanyOptions(cached)
        setRoleErrorMsg('')
        return
      }

      try {
        setLoading(true)
        setRoleErrorMsg('')

        const cleanRole = roleToFetch.match(/\(([^)]+)\)/)?.[1] || roleToFetch
        console.log('🔍 CompanySearch: Fetching companies for role:', cleanRole)

        const response = await getCompaniesWithDesignation(cleanRole, search)
        console.log('✅ CompanySearch: API Response:', response)

        if (response?.result === 0) {
          setRoleErrorMsg(
            "Comparison for this role is not possible since we don't have enough companies. Please try another role.",
          )
          setCompanyOptions([])
          return
        }

        const companies =
          response?.matching_companies || response?.companies || []
        console.log('📊 CompanySearch: Companies received:', companies)

        cacheRef.current.set(cacheKey, companies)
        setCompanyOptions(companies)
        setRoleErrorMsg('')
      } catch (error) {
        console.error('❌ CompanySearch: Error fetching companies:', error)
        setCompanyOptions([])
        setRoleErrorMsg('Error fetching companies. Please try again.')
      } finally {
        setLoading(false)
      }
    },
    [],
  )

  // Debounced fetch function
  const debouncedFetchCompanies = useMemo(
    () =>
      debounce(
        (role: string, search: string) => fetchCompanies(role, search),
        300,
      ),
    [fetchCompanies],
  )

  // Fetch companies when role changes (but don't show list automatically)
  useEffect(() => {
    console.log('🔄 CompanySearch: Role changed, fetching companies:', role)
    if (role) {
      fetchCompanies(role, searchValue)
    } else {
      setCompanyOptions([])
      setRoleErrorMsg('')
    }
  }, [role, fetchCompanies])

  // Handle search value changes
  useEffect(() => {
    if (role && searchValue !== '') {
      debouncedFetchCompanies(role, searchValue)
    }
  }, [searchValue, role, debouncedFetchCompanies])

  // Handle checkbox selection
  const handleCheckboxChange = useCallback(
    (company: string) => {
      const updatedCompanies = selectedCompanies.includes(company)
        ? selectedCompanies.filter((c) => c !== company)
        : [...selectedCompanies, company]

      onCompaniesChange(updatedCompanies)
      setSearchValue('')
    },
    [selectedCompanies, onCompaniesChange],
  )

  // Handle search change
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchValue(value)

    // Only show list if there's a search value and role is selected
    if (value && role) {
      setShowCompanyList(true)
    } else {
      setShowCompanyList(false)
    }
  }

  // Handle search focus - show list only on focus
  const handleSearchFocus = () => {
    if (role) {
      setShowCompanyList(true)
      // Fetch companies if not already loaded
      if (companyOptions.length === 0) {
        fetchCompanies(role, searchValue)
      }
    }
  }

  // Handle search blur - hide list after delay
  const handleSearchBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current)
    }

    hideTimeoutRef.current = setTimeout(() => {
      const relatedTarget = e.relatedTarget as HTMLElement
      const isClickingCompanyList =
        relatedTarget?.closest('.form-check-input') ||
        relatedTarget?.closest('[class*="company-checkbox"]')

      if (!isClickingCompanyList) {
        setShowCompanyList(false)
        // setSearchValue('') // Clear search value on blur
      }
    }, 200)
  }

  // Clear search input
  const handleClearSearch = () => {
    setSearchValue('')
    if (searchInputRef.current) {
      searchInputRef.current.focus()
    }
    // Keep the list shown when clearing search
    if (role) {
      setShowCompanyList(true)
      fetchCompanies(role, '')
    }
  }

  // Remove tag
  const handleRemoveTag = useCallback(
    (company: string, e: React.MouseEvent) => {
      e.preventDefault()
      e.stopPropagation()
      handleCheckboxChange(company)
    },
    [handleCheckboxChange],
  )

  // Clear all selected companies
  const handleClearAll = useCallback(() => {
    onCompaniesChange([])
  }, [onCompaniesChange])

  // Filter companies based on search
  const filteredCompanies = useMemo(() => {
    if (!searchValue.trim()) return companyOptions

    const searchTerm = searchValue.toLowerCase().trim()
    return companyOptions.filter(
      (company) => company?.toLowerCase().includes(searchTerm),
    )
  }, [companyOptions, searchValue])

  return (
    <>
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
              {/* Search Icon */}
              <div className="position-absolute start-0 ms-2">
                {loading ? (
                  <div className="mt-4 mx-2">
                    <div
                      className="spinner-border spinner-border-sm text-muted"
                      role="status"
                      style={{ width: '20px', height: '20px' }}
                    >
                      <span className="visually-hidden">Loading...</span>
                    </div>
                  </div>
                ) : (
                  <Image
                    src={searchImg}
                    alt="Search Icon"
                    className="mt-3"
                    width={25}
                    height={25}
                    style={{ filter: 'grayscale(1) opacity(0.6)' }}
                  />
                )}
              </div>

              {/* Clear Search Button */}
              {searchValue && (
                <div className="position-absolute end-0 me-3">
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    className="btn btn-link p-0 mt-4 text-muted"
                    style={{ border: 'none', background: 'none' }}
                    onMouseDown={(e) => e.preventDefault()}
                  >
                    <i className="bi bi-x-lg"></i>
                  </button>
                </div>
              )}

              {/* Search Input */}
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
                  paddingRight: searchValue ? '2.5rem' : '1rem',
                }}
              />

              <label
                className={`form-label fs-18 mt-1  ${styles.search_label}`}
              >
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
                        onClick={(e) => handleRemoveTag(company, e)}
                        className={styles.removeButton}
                        onMouseDown={(e) => e.preventDefault()}
                      >
                        ✕
                      </button>
                    </span>
                  ))}
                  {selectedCompanies.length > 5 && !expanded && (
                    <span
                      onClick={() => setExpanded(true)}
                      className={`${styles.showMore} mt-2 text-muted fw-semibold`}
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

              {/* Error Message */}
              {roleErrorMsg && (
                <div className="mt-3">
                  <RoleErrorMessage message={roleErrorMsg} />
                </div>
              )}
            </div>
          </Form>
        </Card.Body>
      </Card>

      {/* Company List Results - Only show when user focuses on search field */}
      {showCompanyList && role && (
        <Card
          ref={companyListCardRef}
          className={`mt-3 p-3 border-0 rounded-0 w-50 ${styles.form_card_box}`}
          style={{
            minHeight: '300px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {loading ? (
            <div
              className="d-flex justify-content-center align-items-center"
              style={{ minHeight: '200px' }}
            >
              <p className="text-muted fs-14">Loading companies...</p>
            </div>
          ) : (
            <>
              {selectedCompanies.length >= 10 ? (
                <p className="text-muted fs-14 mb-3">
                  You have reached the maximum limit of 10 companies.
                </p>
              ) : (
                <p className="text-muted fs-14 mb-1">
                  We have {filteredCompanies.length} companies based on the
                  selected role
                  {searchValue && ` matching "${searchValue}"`}
                </p>
              )}

              {/* Company List */}
              <div
                className="d-flex flex-column gap-2"
                style={{
                  position: 'relative',
                  minHeight: '200px',
                  maxHeight: '400px',
                  overflowY: 'auto',
                }}
              >
                {filteredCompanies.length === 0 ? (
                  <div className="text-muted fs-14 py-3 text-center">
                    {searchValue
                      ? 'No companies found matching your search.'
                      : 'No companies available.'}
                  </div>
                ) : (
                  filteredCompanies.map((company, index) => {
                    const isSelected = selectedCompanies.includes(company)
                    const isMaxReached =
                      selectedCompanies.length >= 10 && !isSelected

                    return (
                      <div
                        key={`${company}-${index}`}
                        className="d-flex align-items-center border-bottom py-2"
                        style={{
                          minHeight: '44px',
                          cursor: isMaxReached ? 'not-allowed' : 'pointer',
                          padding: '8px 12px',
                          margin: '2px 0',
                          borderRadius: '4px',
                          transition: 'background-color 0.2s ease',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = '#f8f9fa'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = 'transparent'
                        }}
                        onClick={() =>
                          !isMaxReached && handleCheckboxChange(company)
                        }
                      >
                        <div
                          className="form-check"
                          style={{ margin: '0', flex: '0 0 auto' }}
                        >
                          <input
                            type="checkbox"
                            id={`company-checkbox-${company}-${index}`}
                            className="form-check-input"
                            checked={isSelected}
                            disabled={isMaxReached}
                            onChange={() => {}}
                            style={{
                              transform: 'scale(1.2)',
                              marginRight: '12px',
                              cursor: isMaxReached ? 'not-allowed' : 'pointer',
                            }}
                          />
                          <label
                            htmlFor={`company-checkbox-${company}-${index}`}
                            className="form-check-label"
                            style={{
                              cursor: isMaxReached ? 'not-allowed' : 'pointer',
                              userSelect: 'none',
                              opacity: isMaxReached ? 0.6 : 1,
                              wordBreak: 'break-word',
                            }}
                          >
                            {searchValue
                              ? (() => {
                                  const lowerCompany = company.toLowerCase()
                                  const lowerSearch = searchValue.toLowerCase()
                                  const matchIndex =
                                    lowerCompany.indexOf(lowerSearch)

                                  if (matchIndex !== -1) {
                                    const beforeMatch = company.substring(
                                      0,
                                      matchIndex,
                                    )
                                    const match = company.substring(
                                      matchIndex,
                                      matchIndex + searchValue.length,
                                    )
                                    const afterMatch = company.substring(
                                      matchIndex + searchValue.length,
                                    )
                                    return (
                                      <span>
                                        {beforeMatch}
                                        <strong className="text-black">
                                          {match}
                                        </strong>
                                        {afterMatch}
                                      </span>
                                    )
                                  }
                                  return company
                                })()
                              : company}
                          </label>
                        </div>
                      </div>
                    )
                  })
                )}
              </div>
            </>
          )}
        </Card>
      )}
    </>
  )
}

export default CompanySearch
