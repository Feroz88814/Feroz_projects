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
  const [showCompanyList, setShowCompanyList] = useState(false)
  
  // Refs for stable data
  const companyListRef = useRef<string[]>([])
  const searchInputRef = useRef<HTMLInputElement>(null)
  const companyListContainerRef = useRef<HTMLDivElement>(null)
  const companyListCardRef = useRef<HTMLDivElement>(null)
  const selectedCompaniesRef = useRef<string[]>(selectedCompanies)
  const cachedCompaniesRef = useRef<Map<string, string[]>>(new Map())
  const currentSearchValueRef = useRef<string>(searchValue)
  const isScrollingRef = useRef(false)
  const lastSearchRef = useRef<string>('')
  const hideTimeoutRef = useRef<NodeJS.Timeout>()

  // Update refs without causing re-renders
  useEffect(() => {
    selectedCompaniesRef.current = selectedCompanies
  }, [selectedCompanies])

  useEffect(() => {
    currentSearchValueRef.current = searchValue
  }, [searchValue])

  // Clear hide timeout on unmount
  useEffect(() => {
    return () => {
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current)
      }
    }
  }, [])

  // Immediate scroll function
  const scrollToCompanyList = useCallback(() => {
    if (isScrollingRef.current) return
    
    isScrollingRef.current = true
    
    requestAnimationFrame(() => {
      if (companyListCardRef.current) {
        const element = companyListCardRef.current
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
        const offsetPosition = elementPosition - 100
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        })
        
        // Highlight effect
        element.style.transition = 'box-shadow 0.3s ease'
        element.style.boxShadow = '0 0 0 3px rgba(0, 123, 255, 0.3)'
        
        setTimeout(() => {
          if (element) {
            element.style.boxShadow = ''
          }
          isScrollingRef.current = false
        }, 1000)
      } else {
        isScrollingRef.current = false
      }
    })
  }, [])

  const fetchCompanies = useCallback(
    async (role: string, search: string, showLoader: boolean = true) => {
      if (!role) {
        companyListRef.current = []
        setShowCompanyList(false)
        return
      }

      const cacheKey = `${role}-${search || 'initial'}`
      
      // Check cache first
      if (cachedCompaniesRef.current.has(cacheKey)) {
        const cachedList = cachedCompaniesRef.current.get(cacheKey)!
        companyListRef.current = cachedList
        setShowCompanyList(cachedList.length > 0)
        
        // Immediate scroll for cached results
        if (cachedList.length > 0) {
          setTimeout(scrollToCompanyList, 100)
        }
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
          companyListRef.current = []
          setShowCompanyList(false)
          cachedCompaniesRef.current.set(cacheKey, [])
          return
        }
        
        cachedCompaniesRef.current.set(cacheKey, companiesArray)
        companyListRef.current = companiesArray
        setShowCompanyList(companiesArray.length > 0)
        
        // Immediate scroll for API results
        if (companiesArray.length > 0) {
          setTimeout(scrollToCompanyList, 150)
        }
      } catch (error) {
        console.error('Error fetching companies:', error)
        companyListRef.current = []
        setShowCompanyList(false)
        cachedCompaniesRef.current.set(cacheKey, [])
      } finally {
        if (showLoader) {
          setLoading(false)
        }
      }
    },
    [dispatch, scrollToCompanyList],
  )

  const debouncedFetchCompanies = useMemo(
    () =>
      debounce(
        (role: string, search: string) => fetchCompanies(role, search, true),
        300,
      ),
    [fetchCompanies],
  )

  // Role change effect
  useEffect(() => {
    if (role) {
      fetchCompanies(role, searchValue, false)
    } else {
      companyListRef.current = []
      setShowCompanyList(false)
    }
  }, [role])

  // Search value effect - optimized for immediate response
  useEffect(() => {
    if (role) {
      const cacheKey = `${role}-${searchValue}`
      
      if (cachedCompaniesRef.current.has(cacheKey)) {
        const cachedList = cachedCompaniesRef.current.get(cacheKey)!
        companyListRef.current = cachedList
        setShowCompanyList(cachedList.length > 0)
        
        // Immediate scroll for cached search results
        if (cachedList.length > 0 && searchValue !== lastSearchRef.current) {
          setTimeout(scrollToCompanyList, 50)
        }
      } else if (searchValue !== lastSearchRef.current) {
        debouncedFetchCompanies(role, searchValue)
      }
      
      lastSearchRef.current = searchValue
    }
  }, [searchValue, role, debouncedFetchCompanies, scrollToCompanyList])

  // Enhanced click outside handler
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement
    
      const isOutsideSearch = searchInputRef.current && !searchInputRef.current.contains(target)
      const isOutsideCompanyList = companyListContainerRef.current && !companyListContainerRef.current.contains(target)
      const isOutsideCompanyCard = companyListCardRef.current && !companyListCardRef.current.contains(target)
      
      const isClickingSelectedTag = target.closest(`.${styles.selectedTag}`) || 
                                   target.closest(`.${styles.removeButton}`) ||
                                   target.closest(`.${styles.showMore}`)
      
      if (isOutsideSearch && isOutsideCompanyList && isOutsideCompanyCard && !isClickingSelectedTag) {
        setShowCompanyList(false)
            onSearchClear()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      debouncedFetchCompanies.cancel()
    }
  }, [debouncedFetchCompanies])

  // Handle checkbox selection with focus preservation
  const handleCheckboxChange = useCallback((company: string, event?: React.MouseEvent) => {
    if (event) {
      event.preventDefault()
      event.stopPropagation()
    }
    
    const currentSelected = selectedCompaniesRef.current
    const updatedCompanies = currentSelected.includes(company)
      ? currentSelected.filter((c: string) => c !== company)
      : [...currentSelected, company]
    
    selectedCompaniesRef.current = updatedCompanies
    onCompaniesChange(updatedCompanies)

    // Maintain focus on search input but don't hide list immediately
    if (searchInputRef.current) {
      searchInputRef.current.focus()
    }
  }, [onCompaniesChange])

  // Manual render function for company list
  const renderCompanyList = useCallback(() => {
    if (!companyListContainerRef.current) return

    const container = companyListContainerRef.current
    const searchTerm = currentSearchValueRef.current
    const companies = companyListRef.current
    const selected = selectedCompaniesRef.current
    
    // Filter companies based on current search
    const companiesToShow = searchTerm.trim() 
      ? companies.filter(company => 
          company.toLowerCase().includes(searchTerm.toLowerCase())
        )
      : companies

    // Clear container
    container.innerHTML = ''

    if (companiesToShow.length === 0) {
      if (loading) {
        const loadingMessage = document.createElement('div')
        loadingMessage.className = 'text-muted fs-14 py-3 text-center'
        loadingMessage.textContent = 'Loading companies...'
        container.appendChild(loadingMessage)
      } else {
        const emptyMessage = document.createElement('div')
        emptyMessage.className = 'text-muted fs-14 py-3 text-center'
        emptyMessage.textContent = 'No companies found matching your search.'
        container.appendChild(emptyMessage)
      }
      return
    }

    // Create checkboxes manually
    companiesToShow.forEach((company, index) => {
      const isSelected = selected.includes(company)
      const isMaxReached = selected.length >= 10 && !isSelected

      const companyItem = document.createElement('div')
      companyItem.className = 'd-flex align-items-center border-bottom py-2'
      companyItem.style.minHeight = '44px'
      companyItem.style.cursor = 'pointer'
      companyItem.style.padding = '8px 12px'
      companyItem.style.margin = '2px 0'
      companyItem.style.borderRadius = '4px'
      companyItem.style.transition = 'background-color 0.2s ease'

      // Hover effect
      companyItem.addEventListener('mouseenter', () => {
        companyItem.style.backgroundColor = '#f8f9fa'
      })
      companyItem.addEventListener('mouseleave', () => {
        companyItem.style.backgroundColor = 'transparent'
      })

      const formCheck = document.createElement('div')
      formCheck.className = 'form-check'
      formCheck.style.margin = '0'

      const checkbox = document.createElement('input')
      checkbox.type = 'checkbox'
      checkbox.id = `company-checkbox-${company}-${index}`
      checkbox.className = 'form-check-input'
      checkbox.checked = isSelected
      checkbox.disabled = isMaxReached
      checkbox.style.transform = 'scale(1.2)'
      checkbox.style.marginRight = '12px'
      checkbox.style.cursor = isMaxReached ? 'not-allowed' : 'pointer'

      // Enhanced click handler with event prevention
      const handleClick = (e: MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()
        if (!isMaxReached) {
          handleCheckboxChange(company)
        }
      }

      checkbox.addEventListener('click', handleClick)
      companyItem.addEventListener('click', handleClick)

      const label = document.createElement('label')
      label.htmlFor = `company-checkbox-${company}-${index}`
      label.className = 'form-check-label'
      label.style.cursor = isMaxReached ? 'not-allowed' : 'pointer'
      label.style.userSelect = 'none'
      
      // Use innerHTML for highlighting
      if (searchTerm.trim()) {
        const lowerCompany = company.toLowerCase()
        const lowerSearch = searchTerm.toLowerCase()
        const matchIndex = lowerCompany.indexOf(lowerSearch)
        
        if (matchIndex !== -1) {
          const beforeMatch = company.substring(0, matchIndex)
          const match = company.substring(matchIndex, matchIndex + searchTerm.length)
          const afterMatch = company.substring(matchIndex + searchTerm.length)
          label.innerHTML = `${beforeMatch}<strong class="text-black">${match}</strong>${afterMatch}`
        } else {
          label.textContent = company
        }
      } else {
        label.textContent = company
      }

      if (isMaxReached) {
        label.style.opacity = '0.6'
      }

      formCheck.appendChild(checkbox)
      formCheck.appendChild(label)
      companyItem.appendChild(formCheck)
      container.appendChild(companyItem)
    })
  }, [loading, handleCheckboxChange])

  // Render company list when needed
  useEffect(() => {
    if (showCompanyList && companyListContainerRef.current) {
      renderCompanyList()
    }
  }, [showCompanyList, renderCompanyList])

  const handleClearAll = useCallback(() => {
    selectedCompaniesRef.current = []
    onCompaniesChange([])
    renderCompanyList()
  }, [onCompaniesChange, renderCompanyList])

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    onSearchChange(value)

    if (value && role) {
      setShowCompanyList(true)
    } else if (!value && role && companyListRef.current.length > 0) {
      setShowCompanyList(true)
    }
  }

  // Enhanced search focus handler - show list on focus
  const handleSearchFocus = () => {
    if (role && companyListRef.current.length > 0) {
      setShowCompanyList(true)
    } else if (role) {
      fetchCompanies(role, searchValue, false)
    }
  }

  // Enhanced search blur handler - hide list after delay
  const handleSearchBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    // Clear any existing timeout
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current)
    }

    // Set a timeout to hide the list
    hideTimeoutRef.current = setTimeout(() => {
      const relatedTarget = e.relatedTarget as HTMLElement
      const isClickingCompanyList = relatedTarget?.closest('.form-check-input') || 
                                   relatedTarget?.closest('[class*="company-checkbox"]') ||
                                   relatedTarget?.closest(`.${styles.removeButton}`) ||
                                   relatedTarget?.closest(`.${styles.selectedTag}`) ||
                                   relatedTarget?.closest(`.${styles.showMore}`)
      
      if (!isClickingCompanyList) {
        setShowCompanyList(false)
      }
    }, 200)
  }

  // Clear search input
  const handleClearSearch = () => {
    onSearchClear()
    if (searchInputRef.current) {
      searchInputRef.current.focus()
    }
    setShowCompanyList(true)
  }

  const handleRemoveTag = useCallback((company: string, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    handleCheckboxChange(company, e)
  }, [handleCheckboxChange])

  const getDisplayedCount = useCallback(() => {
    if (!searchValue.trim()) return companyListRef.current.length
    
    const searchTerm = searchValue.toLowerCase().trim()
    return companyListRef.current.filter(company => 
      company.toLowerCase().includes(searchTerm)
    ).length
  }, [searchValue])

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
                    onMouseDown={(e) => e.preventDefault()}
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

              {roleErrorMsg && <RoleErrorMessage message={roleErrorMsg} />}
            </div>
          </Form>
        </Card.Body>
      </Card>

      {/* Company list results */}
      {showCompanyList && role && (
        <Card
          ref={companyListCardRef}
          className={`mt-3 p-3 border-0 rounded-0 w-50 ${styles.form_card_box}`}
          style={{ 
            minHeight: '300px',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {loading ? (
            <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '200px' }}>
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
                  We have {getDisplayedCount()} companies based on the selected role
                  {searchValue && ` matching "${searchValue}"`}
                </p>
              )}

              {/* Manual render container */}
              <div 
                ref={companyListContainerRef}
                className="d-flex flex-column gap-2"
                style={{
                  position: 'relative',
                  minHeight: '200px',
                  maxHeight: '400px',
                  overflowY: 'auto'
                }}
              />
            </>
          )}
        </Card>
      )}
    </>
  )
}

export default CompanySearch