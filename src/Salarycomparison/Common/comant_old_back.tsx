import React, { useState, useCallback, useEffect, useMemo, useRef } from 'react'
import { Card } from 'react-bootstrap'
import { Form } from 'formik'
import styles from '../../Salarycomparison/Common/Comparison.module.scss'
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
import CompaniesSelect from './companiesDropDown/CompaniesSelect'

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

  // State variables that were missing
  const [loading, setLoading] = useState(false)
  const [showCompanyList, setShowCompanyList] = useState(false)

  // Refs for stable data
  const companyListRef = useRef<string[]>([])
  const selectedCompaniesRef = useRef<string[]>(selectedCompanies)
  const cachedCompaniesRef = useRef<Map<string, string[]>>(new Map())
  const currentSearchValueRef = useRef<string>(searchValue)

  // Update refs without causing re-renders
  useEffect(() => {
    selectedCompaniesRef.current = selectedCompanies
  }, [selectedCompanies])

  useEffect(() => {
    currentSearchValueRef.current = searchValue
  }, [searchValue])

  // Scroll function that was missing
  const scrollToCompanyList = useCallback(() => {
    const element = document.getElementById('company-search-section')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }, [])

  const [dynamicCompanyOptions, setDynamicCompanyOptions] = useState<
    { value: string; label: string }[]
  >([])

  // Handle company selection change
  const handleCompaniesChange = useCallback((selectedOptions: any[]) => {
    const selectedCompanies = selectedOptions.map(option => option.value)
    onCompaniesChange(selectedCompanies)
  }, [onCompaniesChange])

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

        // Update MultiSelect with cached data
        const companyOptions = cachedList.map((company) => ({
          value: company,
          label: company,
        }))
        setDynamicCompanyOptions(companyOptions)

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

        console.log('--response--', response)
        const companiesArray =
          response?.companies || response?.matching_companies || []

        if (response?.result === 0) {
          dispatch(
            setRoleErrorMsg(
              "Comparison for this role is not possible since we don't have enough companies. Please try another role.",
            ),
          )
          companyListRef.current = []
          setShowCompanyList(false)
          setDynamicCompanyOptions([])
          cachedCompaniesRef.current.set(cacheKey, [])
          return
        }

        cachedCompaniesRef.current.set(cacheKey, companiesArray)
        companyListRef.current = companiesArray
        setShowCompanyList(companiesArray.length > 0)

        // Update MultiSelect with API response data
        const companyOptions = companiesArray.map((company) => ({
          value: company,
          label: company,
        }))
        setDynamicCompanyOptions(companyOptions)

        console.log(
          '🎯 MultiSelect updated with',
          companiesArray.length,
          'companies from API',
        )

        // Immediate scroll for API results
        if (companiesArray.length > 0) {
          setTimeout(scrollToCompanyList, 150)
        }
      } catch (error) {
        console.error('Error fetching companies:', error)
        companyListRef.current = []
        setShowCompanyList(false)
        setDynamicCompanyOptions([])
        cachedCompaniesRef.current.set(cacheKey, [])
      } finally {
        if (showLoader) {
          setLoading(false)
        }
      }
    },
    [dispatch, scrollToCompanyList],
  )

  // Role change effect
  useEffect(() => {
    if (role) {
      fetchCompanies(role, searchValue, false)
    } else {
      companyListRef.current = []
      setShowCompanyList(false)
      setDynamicCompanyOptions([])
    }
  }, [role, fetchCompanies, searchValue])

  // Convert selected companies to the format expected by CompaniesSelect
  const selectedCompaniesForSelect = useMemo(() => {
    return selectedCompanies.map(company => ({
      value: company,
      label: company
    }))
  }, [selectedCompanies])

  return (
    <>
      <Card
        id="company-search-section"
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
              <CompaniesSelect
                options={dynamicCompanyOptions}
                setSelectedvalues={handleCompaniesChange}
                selectedvalues={selectedCompaniesForSelect}
              />
            </div>
          </Form>
          
          {/* Show loading state */}
          {loading && (
            <div className="text-center mt-3">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          )}

          {/* Show role error message */}
          {roleErrorMsg && (
            <div className="mt-3">
              <RoleErrorMessage message={roleErrorMsg} />
            </div>
          )}
        </Card.Body>
      </Card>
    </>
  )
}

export default CompanySearch