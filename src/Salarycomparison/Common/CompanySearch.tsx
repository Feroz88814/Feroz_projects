// components/CompanySearch/CompanySearch.tsx
import React, { useState, useCallback, useEffect, useMemo } from 'react'
import { Card, FormCheck } from 'react-bootstrap'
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
  const [searchInput, setSearchInput] = useState('')
  const [searchText, setSearchText] = useState('')
  const [expanded, setExpanded] = useState(false)
  const [companyList, setCompanyList] = useState<string[]>([])

  const [showCompanyList, setShowCompanyList] = useState(false)

  // Debounced search setter
  const debouncedSetSearch = useMemo(
    () => debounce((val: string) => setSearchText(val), 400),
    [],
  )

  // Fetch companies API
  const fetchCompanies = useCallback(
    async (role: string, search: string, showLoader: boolean = true) => {
      if (!role) {
        setCompanyList([])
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
          return
        }
        setCompanyList(companiesArray)
      } catch (error) {
        console.error('Error fetching companies:', error)
        setCompanyList([])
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

  // Effects
  useEffect(() => {
    if (role && !searchText) {
      fetchCompanies(role, '', false)
    }
  }, [fetchCompanies, role, searchText])

  useEffect(() => {
    if (role && searchText) {
      debouncedFetchCompanies(role, searchText)
    }
  }, [searchText, role, debouncedFetchCompanies])

  useEffect(() => {
    return () => {
      debouncedSetSearch.cancel()
      debouncedFetchCompanies.cancel()
    }
  }, [debouncedSetSearch, debouncedFetchCompanies])

  // Memoized filtered list
  const filteredCompanies = useMemo(() => {
    if (!searchText) return companyList
    const lowerSearch = searchText.toLowerCase()
    return companyList.filter((c) => c.toLowerCase().includes(lowerSearch))
  }, [companyList, searchText])

  // Handle checkbox selection
  const handleCheckboxChange = (company: string) => {
    const updatedCompanies = selectedCompanies.includes(company)
      ? selectedCompanies.filter((c: string) => c !== company)
      : [...selectedCompanies, company]

    onCompaniesChange(updatedCompanies)
    setShowCompanyList(true) // Keep the list open
  }

  // Clear all selected companies
  const handleClearAll = () => {
    onCompaniesChange([])
  }

  // Handle search input change
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchInput(value)
    debouncedSetSearch(value)

    if (value && role) {
      setShowCompanyList(true)
    }
  }

  // Handle search focus
  const handleSearchFocus = () => {
    if (role && companyList.length > 0) {
      setShowCompanyList(true)
    }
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
              <div className="position-absolute">
                <Image
                  src={searchImg}
                  alt="Search Icon"
                  className="mt-4"
                  width={20}
                  height={20}
                />
              </div>

              <input
                type="text"
                className={`form-control act-border-gray fs-20 ${styles.searchInput}`}
                name="search"
                autoComplete="off"
                value={searchInput}
                placeholder=" "
                onChange={handleSearchChange}
                onFocus={handleSearchFocus}
                disabled={!role || disabled}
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
                        onClick={() => handleCheckboxChange(company)}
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
          className={`mt-3 p-3 border-0 rounded-0 w-50 ${styles.form_card_box}`}
        >
          {loading ? (
            <p className="text-muted fs-14 mb-3">Loading companies...</p>
          ) : (
            <>
              {selectedCompanies.length >= 10 ? (
                <p className="text-muted fs-14 mb-3">
                  You’ve reached the maximum limit of 10 companies.
                </p>
              ) : (
                <p className="text-muted fs-14 mb-1">
                  We have {filteredCompanies.length} companies based on the
                  selected role
                </p>
              )}

              <div className="d-flex flex-column gap-2">
                {filteredCompanies.map((company, index) => {
                  const isSelected = selectedCompanies.includes(company)
                  const isMaxReached =
                    selectedCompanies.length >= 10 && !isSelected // disable only unselected ones

                  return (
                    <div
                      key={index}
                      className="d-flex align-items-center border-bottom py-2"
                    >
                      <FormCheck
                        type="checkbox"
                        id={`company-${index}`}
                        label={highlightMatchingText(company, searchText)}
                        checked={isSelected}
                        onChange={() => handleCheckboxChange(company)}
                        disabled={loading || isMaxReached}
                      />
                    </div>
                  )
                })}
              </div>
            </>
          )}
        </Card>
      )}
    </>
  )
}

export default CompanySearch
