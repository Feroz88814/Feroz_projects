import React, { useState, useCallback, useEffect, useMemo } from 'react'
import { Card, FormCheck } from 'react-bootstrap'
import * as Yup from 'yup'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import styles from '../Salarycomparison/Common/Comparison.module.scss'
import ModalOverlay from '../Onboarding/Common/screenOverlay'
import { CustomDropdown } from '../Components/customDropdown'
import searchImg from '../../public/images/dashboard/search_icon.png'
import Image from 'next/image'
import { debounce } from 'lodash'
import { getCompaniesWithDesignation } from '../pages/api/salaryComparison'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../stores/slices/configureStore'
import {
  setRoleErrorMsg,
  clearRoleErrorMsg,
} from '../stores/slices/comparisonSlice'
import { setCurrentSalary } from '../stores/slices/salarySlice'
import RoleErrorMessage from './Common/RoleErrorMessage'
import WarningSign from '../Components/Common/WarningSign'
import ScrollToFieldError from '../Components/Common/ScrollToFieldError'

type SalaryField = 'base_salary' | 'cash_bonus' | 'stock_grant'

interface SalaryFormValues {
  base_salary: string
  cash_bonus: string
  stock_grant: string
  role: string
  totalSalary: number
  selectedCompanies: string[]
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

const CurrentSalary = ({ data, curCompany }: any) => {
  const dispatch = useDispatch()
  const options = data?.options?.roles || []

  const roleErrorMsg = useSelector(
    (state: RootState) => state.comparison.roleErrorMsg,
  )
  const currentSalary = useSelector(
    (state: RootState) => state.salary.currentSalary,
  )

  const getInitialValues = (): SalaryFormValues => {
    if (currentSalary) {
      return {
        base_salary: currentSalary.base_salary || '',
        cash_bonus: currentSalary.cash_bonus || '',
        stock_grant: currentSalary.stock_grant || '',
        role: currentSalary.role || '',
        totalSalary: currentSalary.totalSalary || 0,
        selectedCompanies: currentSalary.selectedCompanies || [],
      }
    }

    // Use curCompany data for initial load
    return {
      base_salary: curCompany?.base_salary
        ? String(curCompany.base_salary).replace(/[^0-9]/g, '')
        : '',
      cash_bonus: curCompany?.cash_bonus
        ? String(curCompany.cash_bonus).replace(/[^0-9]/g, '')
        : '',
      stock_grant: curCompany?.stock_grant
        ? String(curCompany.stock_grant).replace(/[^0-9]/g, '')
        : '',
      role: curCompany?.role || '',
      totalSalary: 0,
      selectedCompanies: [],
    }
  }

  const initialValues: SalaryFormValues = getInitialValues()

//   const validationSchema = Yup.object({
//     base_salary: Yup.number()
//       .typeError('Enter valid salary')
//       .required('Enter your annual base salary'),
//     cash_bonus: Yup.number()
//       .typeError('Enter valid bonus')
//       .required('Enter your annual cash bonus'),
//     stock_grant: Yup.number()
//       .typeError('Enter valid stock value')
//       .required('Enter your annual stock grant'),
//     role: Yup.string().required('Select your role title'),
//   })

  const [loading, setLoading] = useState(false)
  const [searchInput, setSearchInput] = useState('')
  const [searchText, setSearchText] = useState('')
  const [expanded, setExpanded] = useState(false)
  const [companyList, setCompanyList] = useState<string[]>([])
  const [shouldShowLoader, setShouldShowLoader] = useState(false)

  const selectedCompanies = currentSalary?.selectedCompanies || []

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
          setShouldShowLoader(true)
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
          setShouldShowLoader(false)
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
    if (initialValues.role && !searchText) {
      fetchCompanies(initialValues.role, '', false)
    }
  }, [initialValues.role])

  useEffect(() => {
    if (initialValues.role && searchText) {
      debouncedFetchCompanies(initialValues.role, searchText)
    }
  }, [searchText, initialValues.role, debouncedFetchCompanies])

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

  // Debounced redux dispatcher
  const debouncedDispatch = useMemo(
    () => debounce((payload) => dispatch(setCurrentSalary(payload)), 500),
    [dispatch],
  )

  // Calculate total salary
  const calculateTotal = (values: SalaryFormValues): number => {
    const base = Number(values.base_salary) || 0
    const bonus = Number(values.cash_bonus) || 0
    const stock = Number(values.stock_grant) || 0
    return base + bonus + stock
  }

  // Format currency display - only for display, not for storage
  const formatCurrencyDisplay = (val: string): string => {
    if (!val) return ''
    const numericValue = val.replace(/[^0-9]/g, '')
    return numericValue ? `$${numericValue}` : ''
  }

  // Extract numeric value from input
  const extractNumericValue = (value: string): string => {
    return value.replace(/[^0-9]/g, '')
  }

  // Check if field has value (for clear button)
  const hasValue = (val: string): boolean => {
    return !!val && val.replace(/[^0-9]/g, '').length > 0
  }

  // Event handlers
  const handleCheckboxChange = (company: string, values: SalaryFormValues) => {
    const updatedCompanies = selectedCompanies.includes(company)
      ? selectedCompanies.filter((c: string) => c !== company)
      : [...selectedCompanies, company]

    const total = calculateTotal(values)

    const payload = {
      ...values,
      totalSalary: total,
      selectedCompanies: updatedCompanies,
    }

    dispatch(setCurrentSalary(payload))
  }

  // Clear all selected companies
  const handleClearAll = (values: SalaryFormValues) => {
    const total = calculateTotal(values)
    const payload = {
      ...values,
      totalSalary: total,
      selectedCompanies: [],
    }
    dispatch(setCurrentSalary(payload))
  }

  const handleRoleClear = (setFieldValue: any, values: SalaryFormValues) => {
    setFieldValue('role', '')
    setCompanyList([])
    setSearchInput('')
    setSearchText('')

    const total = calculateTotal(values)

    const payload = {
      ...values,
      role: '',
      totalSalary: total,
      selectedCompanies: [],
    }
    dispatch(setCurrentSalary(payload))
  }
  const updateRedux = (values: SalaryFormValues) => {
    const total = calculateTotal(values)
    const payload: SalaryFormValues = {
      ...values,
      totalSalary: total,
      selectedCompanies: values.selectedCompanies || [],
    }
    dispatch(setCurrentSalary(payload))
  }

  const handleFieldChange = (
    field: SalaryField,
    value: string,
    setFieldValue: any,
    values: SalaryFormValues,
  ) => {
    const rawValue = extractNumericValue(value)
    setFieldValue(field, rawValue)

    const updatedValues = { ...values, [field]: rawValue }
    const total = calculateTotal(updatedValues)

    const payload = {
      ...updatedValues,
      totalSalary: total,
    }
    debouncedDispatch(payload)
  }

  // Clear individual field
  const handleFieldClear = (
    field: SalaryField,
    setFieldValue: any,
    values: SalaryFormValues,
  ) => {
    console.log('Clearing field:', field)
    setFieldValue(field, '')
    const updatedValues = {
      ...values,
      [field]: '',
    }
    updateRedux(updatedValues)
  }

  const handleDropdownChange = (
    selected: any,
    setFieldValue: any,
    values: SalaryFormValues,
  ) => {
    let roleValue = ''

    if (Array.isArray(selected)) {
      if (selected.length === 0) {
        handleRoleClear(setFieldValue, values)
        return
      }
      roleValue = selected[0]?.value || ''
    } else {
      if (!selected) {
        handleRoleClear(setFieldValue, values)
        return
      }
      roleValue = selected?.value || ''
    }

    setFieldValue('role', roleValue)
    setSearchInput('')
    setSearchText('')

    const total = calculateTotal(values)

    const payload = {
      ...values,
      role: roleValue,
      totalSalary: total,
      selectedCompanies: [],
    }
    dispatch(setCurrentSalary(payload))

    if (roleValue) {
      fetchCompanies(roleValue, '', true)
    }
  }

  const salaryFields = [
    { field: 'base_salary' as SalaryField, label: 'base salary' },
    { field: 'cash_bonus' as SalaryField, label: 'cash bonus' },
    { field: 'stock_grant' as SalaryField, label: 'stock grant' },
  ]

  return (
    <div>
      <Formik
        initialValues={initialValues}
        // validationSchema={validationSchema}
        onSubmit={() => {}}
        enableReinitialize={false} 
      >
        {({ values, setFieldValue }) => {
          const total = calculateTotal(values)
          console.log('Current Formik values:', values)

          return (
            <Form name="current-salary-form">
              <ScrollToFieldError />
              <Card className={`p-4 rounded-0 border-0 ${styles.form_card}`}>
                <h3 className="fw-semibold fs-24">1. Role & Salary Details</h3>
                <Card.Body className="ps-0 border-0 rounded-0">
                  <div className="myaccount_form row">
                    <div className="form-group col-md-6">
                      <CustomDropdown
                        placeholder="Select your role title *"
                        className={styles.dropdownstyle}
                        values={
                          values.role
                            ? [{ label: values.role, value: values.role }]
                            : []
                        }
                        onChange={(selected: any) =>
                          handleDropdownChange(selected, setFieldValue, values)
                        }
                        options={options}
                        isClearable={true}
                      />
                      <ErrorMessage
                        className="error"
                        name="role"
                        component="div"
                      />
                    </div>

                    {/* Salary Fields */}
                    {salaryFields.map(({ field, label }) => (
                      <div
                        key={field}
                        className="form-floating form-group col-md-6 position-relative"
                      >
                        <Field
                          type="text"
                          className="form-control act-border-gray fs-18 pr-5"
                          name={field}
                          value={formatCurrencyDisplay(values[field])}
                          onChange={(e: any) =>
                            handleFieldChange(
                              field,
                              e.target.value,
                              setFieldValue,
                              values,
                            )
                          }
                          placeholder=" "
                        />
                        {hasValue(values[field]) && (
                          <button
                            type="button"
                            className="btn btn-sm position-absolute border-0 bg-transparent"
                            style={{
                              right: '10px',
                              top: '50%',
                              transform: 'translateY(-50%)',
                              zIndex: 10,
                              fontSize: '16px',
                              color: '#666',
                              cursor: 'pointer',
                            }}
                            onClick={() =>
                              handleFieldClear(field, setFieldValue, values)
                            }
                            onMouseDown={(e) => {
                              e.preventDefault()
                              e.stopPropagation()
                            }}
                          >
                            ✕
                          </button>
                        )}
                        <label className="form-label fs-20">
                          Enter your annual {label}{' '}
                          <span className="text-danger">*</span>
                        </label>
                        <ErrorMessage
                          className="error"
                          name={field}
                          component="div"
                        />
                      </div>
                    ))}
                  </div>
                  <div
                    className={`mt-3 p-4 ${styles.salary_summary} comparisonHeading`}
                  >
                    <h5 className={`m-0 fw-semibold ${styles.salary_text}`}>
                      We take it that your total approx compensation is
                      <span
                        className={`${styles.salary_amount} linearheading_act-textgradient--pri__B9yPO fw-semibold`}
                      >
                        ${total.toLocaleString()}
                      </span>
                    </h5>
                  </div>
                </Card.Body>
              </Card>

              <Card
                className={`mt-4 p-4 pb-3 border-0 rounded-0 ${styles.form_card_box}`}
              >
                <h4 className="fw-semibold fs-24">
                  2. Select companies you want to compare with{' '}
                  <WarningSign
                    message="Select minimum of 6 companies for comparison."
                    placement="bottom"
                  />
                </h4>
                <h6 className="fs-18 subtitle text-secondary">
                  You must <strong>select</strong> a minimum of{' '}
                  <strong>06</strong> companies for the comparison.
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

                      <Field
                        type="text"
                        className={`form-control act-border-gray fs-20 ${styles.searchInput}`}
                        name="search"
                        autoComplete="off"
                        value={searchInput}
                        placeholder=" "
                        onChange={(e: any) => {
                          setSearchInput(e.target.value)
                          debouncedSetSearch(e.target.value)
                        }}
                        disabled={!values.role}
                      />
                      <label className="form-label fs-16 mt-2 mx-4">
                        Search companies <span className="text-danger">*</span>
                      </label>

                      {/* Selected Companies Tags */}
                      {selectedCompanies.length > 0 && (
                        <div
                          className={`mt-3 d-flex flex-wrap gap-2 ${styles.main_tag}`}
                        >
                          {(expanded
                            ? selectedCompanies
                            : selectedCompanies.slice(0, 5)
                          ).map((company: string) => (
                            <span key={company} className={styles.selectedTag}>
                              <span className={styles.label}>{company}</span>
                              <button
                                type="button"
                                onClick={() =>
                                  handleCheckboxChange(company, values)
                                }
                                className={styles.removeButton}
                              >
                                ✕
                              </button>
                            </span>
                          ))}
                          {selectedCompanies.length > 5 && !expanded && (
                            <span
                              onClick={() => setExpanded(true)}
                              className={styles.showMore}
                              style={{ cursor: 'pointer' }}
                            >
                              +{selectedCompanies.length - 5}
                            </span>
                          )}
                          {expanded && selectedCompanies.length > 5 && (
                            <div className="d-flex align-items-center gap-2">
                              <span
                                onClick={() => setExpanded(false)}
                                className="mt-3 text-primary-emphasis fw-bold"
                                style={{ cursor: 'pointer' }}
                              >
                                Show less 
                              </span>
                              <span className="fw-bold mt-3 text-body-tertiary">|</span>
                              <span
                                onClick={() => handleClearAll(values)}
                                className="mt-3 text-primary-emphasis fw-bold"
                                style={{ cursor: 'pointer' }}
                              >
                                Clear all
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                      {roleErrorMsg && (
                        <RoleErrorMessage message={roleErrorMsg} />
                      )}
                    </div>
                  </Form>
                </Card.Body>
              </Card>

              {/* Company List */}
              {searchText && values.role && (
                <Card
                  className={`mt-3 p-3 border-0 rounded-0 w-50 ${styles.form_card_box}`}
                >
                  {loading ? (
                    <p className="text-muted fs-14 mb-3">
                      Loading companies...
                    </p>
                  ) : (
                    <>
                      <p className="text-muted fs-14 mb-3">
                        We have {filteredCompanies.length} companies based on
                        the selected role
                      </p>
                      <div className="d-flex flex-column gap-2">
                        {filteredCompanies.map((company, index) => (
                          <div
                            key={index}
                            className="d-flex align-items-center border-bottom py-2"
                          >
                            <FormCheck
                              type="checkbox"
                              id={`company-${index}`}
                              label={highlightMatchingText(company, searchText)}
                              checked={selectedCompanies.includes(company)}
                              onChange={() =>
                                handleCheckboxChange(company, values)
                              }
                              disabled={loading}
                            />
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </Card>
              )}
            </Form>
          )
        }}
      </Formik>
      {shouldShowLoader && loading && <ModalOverlay />}
    </div>
  )
}

export default CurrentSalary