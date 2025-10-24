import React, { useState, useCallback, useEffect, useMemo, useRef } from 'react'
import { Card } from 'react-bootstrap'
import { Form } from 'formik'
import styles from '../../Salarycomparison/Common/Comparison.module.scss'

import { getCompaniesWithDesignation } from '../../pages/api/salaryComparison'
import { useDispatch } from 'react-redux'

import {
  setRoleErrorMsg,
  clearRoleErrorMsg,
} from '../../stores/slices/comparisonSlice'
import WarningSign from '../../Components/Common/WarningSign'
import CompaniesSelect from './companiesDropDown/CompaniesSelect'

interface CompanySearchProps {
  role: string
  selectedCompanies: string[] // Receive selected companies as prop
  // eslint-disable-next-line no-unused-vars
  onCompaniesChange: (companies: string[]) => void
  title?: string
  disabled?: boolean
  currentSalaryCompanies?: string[]
  showCurrentSalaryHint?: boolean
}

const CompanySearch: React.FC<CompanySearchProps> = ({
  role,
  selectedCompanies, // Receive from parent
  onCompaniesChange,
  title = 'Select companies you want to compare with',
  disabled = false,
  currentSalaryCompanies = [],
  showCurrentSalaryHint,
}) => {
  const dispatch = useDispatch()
  const [loading, setLoading] = useState(false)
  const [companyOptions, setCompanyOptions] = useState<{ value: string; label: string }[]>([])
  const cacheRef = useRef<Map<string, string[]>>(new Map())
  const [searchtext, setSearchtext] = useState<any>()
  // Handle companies selection - directly use the prop
  const handleCompaniesSelectChange = useCallback((selectedOptions: any[]) => {
    const companies = Array.isArray(selectedOptions) 
      ? selectedOptions.map(item => item.value)
      : []
    

    onCompaniesChange(companies) // Directly notify parent
  }, [onCompaniesChange])

  // Fetch companies function
  const fetchCompanies = useCallback(async (roleToFetch: string) => {
    if (!roleToFetch) {
      setCompanyOptions([])
      return
    }

    const cacheKey = roleToFetch
    if (cacheRef.current.has(cacheKey)) {
      const cached = cacheRef.current.get(cacheKey)!
      setCompanyOptions(cached.map(company => ({ value: company, label: company })))
      return
    }

    try {
      setLoading(true)
      dispatch(clearRoleErrorMsg())
      
      const cleanRole = roleToFetch.match(/\(([^)]+)\)/)?.[1] || roleToFetch
      console.log('🔍 CompanySearch: Fetching companies for role:', cleanRole)
      
      const response = await getCompaniesWithDesignation(cleanRole, searchtext)
      console.log('✅ CompanySearch: API Response:', response)
      
      if (response?.result === 0) {
        dispatch(setRoleErrorMsg("Comparison for this role is not possible since we don't have enough companies. Please try another role."))
        setCompanyOptions([])
        return
      }

      const companies = response?.matching_companies || response?.companies || []
      console.log('📊 CompanySearch: Companies received:', companies)
      
      cacheRef.current.set(cacheKey, companies)
      setCompanyOptions(companies.map((company: any) => ({ value: company, label: company })))
      
    } catch (error) {
      console.error('❌ CompanySearch: Error fetching companies:', error)
      setCompanyOptions([])
    } finally {
      setLoading(false)
    }
  }, [dispatch])

  // Fetch companies when role changes
  useEffect(() => {
    console.log('🔄 CompanySearch: Role changed, fetching companies:', role)
    fetchCompanies(role)
  }, [role, fetchCompanies])

  // Debug: Log current state
  useEffect(() => {
    console.log('📋 CompanySearch: Current state:', {
      role,
      selectedCompanies,
      companyOptionsCount: companyOptions.length,
      currentSalaryCompanies,
      showCurrentSalaryHint
    })
  }, [role, selectedCompanies, companyOptions, currentSalaryCompanies, showCurrentSalaryHint])

  // Convert selected companies to the format expected by CompaniesSelect
  const selectedValues = useMemo(() => {
    return selectedCompanies.map(company => ({ 
      value: company, 
      label: company 
    }))
  }, [selectedCompanies])

  return (
    <Card className={`mt-4 p-4 pb-3 border-0 rounded-0 ${styles.form_card_box}`}>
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

      {/* Debug info (remove in production) */}
      {process.env.NODE_ENV === 'development' && (
        <div className="text-muted fs-12 mb-2">
          Debug: {selectedCompanies.length} companies selected | {companyOptions.length} options available
        </div>
      )}

      <Card.Body className="ps-0">
        <Form className="myaccount_form row account_mb_padding">
          <div className={`form-floating form-group col-md-12 ${styles.searchWrapper}`}>
            <CompaniesSelect
              options={companyOptions}
              setSelectedvalues={handleCompaniesSelectChange}
              selectedvalues={selectedValues}
              searchable={true}
              loading={loading}
              disabled={!role || disabled}
              placeholder={
                !role 
                  ? "Please select a role first" 
                  : loading 
                    ? "Loading companies..." 
                    : "Search and select companies..."
              }
                 setSearchtext={setSearchtext}
            />
            
            {/* Display selected count */}
            {selectedCompanies.length > 0 && (
              <div className="mt-2">
                <small className="text-muted">
                  {selectedCompanies.length} company(s) selected
                  {selectedCompanies.length >= 6 && (
                    <span className="text-success ms-2">
                      <i className="bi bi-check-circle me-1"></i>
                      Minimum requirement met
                    </span>
                  )}
                </small>
              </div>
            )}
          </div>
        </Form>
      </Card.Body>
    </Card>
  )
}

export default CompanySearch