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
import { setExpectedSalary } from '../stores/slices/salarySlice'
import RoleErrorMessage from './Common/RoleErrorMessage'
import WarningSign from '../Components/Common/WarningSign'
import ScrollToFieldError from '../Components/Common/ScrollToFieldError'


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
const ExpectedSalary = ({ data, curCompany }: any) => {
  const dispatch = useDispatch()
  const options = data?.options?.roles || []

  const roleErrorMsg = useSelector(
    (state: RootState) => state.comparison.roleErrorMsg,
  )
  const expectedSalary = useSelector(
    (state: RootState) => state.salary.expectedSalary,
  )

  const initialValues = {
    base_salary: expectedSalary?.base_salary || '',
    cash_bonus: expectedSalary?.cash_bonus || '',
    stock_grant: expectedSalary?.stock_grant || '',
    role:
      expectedSalary?.role !== undefined
        ? expectedSalary.role
        : curCompany?.role || '',
  }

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

  const selectedCompanies = expectedSalary?.selectedCompanies || []

  // Debounced search setter
  const debouncedSetSearch = useMemo(
    () =>
      debounce((val: string) => {
        setSearchText(val)
      }, 400),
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

  // Debounced fetch companies for search
  const debouncedFetchCompanies = useMemo(
    () =>
      debounce((role: string, search: string) => {
        fetchCompanies(role, search, true)
      }, 400),
    [fetchCompanies],
  )

  // Initial load or when role changes - don't show loader for initial load
  useEffect(() => {
    if (initialValues.role && !searchText) {
      fetchCompanies(initialValues.role, '', false) // Don't show loader for initial load
    }
  }, [initialValues.role]) // Removed searchText dependency for initial load

  // When search text changes, fetch with loader
  useEffect(() => {
    if (initialValues.role && searchText) {
      debouncedFetchCompanies(initialValues.role, searchText)
    }
  }, [searchText, initialValues.role, debouncedFetchCompanies])

  // Cleanup debounce on unmount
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
    () =>
      debounce((payload) => {
        dispatch(setExpectedSalary(payload))
      }, 500),
    [dispatch],
  )

  // Immediate checkbox handler without debounce for better UX
  const handleCheckboxChange = (company: string, values: any) => {
    const updatedCompanies = selectedCompanies.includes(company)
      ? selectedCompanies.filter((c: string) => c !== company)
      : [...selectedCompanies, company]

    const total =
      (Number(values.base_salary) || 0) +
      (Number(values.cash_bonus) || 0) +
      (Number(values.stock_grant) || 0)

    const payload = {
      ...values,
      totalSalary: total,
      selectedCompanies: updatedCompanies,
    }

    dispatch(setExpectedSalary(payload))
  }

  // Handle role clearing properly
  const handleRoleClear = (setFieldValue: any, values: any) => {
    setFieldValue('role', '')
    setCompanyList([])
    setSearchInput('')
    setSearchText('')

    const total =
      (Number(values.base_salary) || 0) +
      (Number(values.cash_bonus) || 0) +
      (Number(values.stock_grant) || 0)

    const payload = {
      ...values,
      role: '',
      totalSalary: total,
      selectedCompanies: [],
    }
    dispatch(setExpectedSalary(payload))
  }
  type SalaryField = 'base_salary' | 'cash_bonus' | 'stock_grant'
  const handleFieldChange = (
    field: SalaryField,
    value: string,
    setFieldValue: any,
    values: typeof initialValues,
  ) => {
    const rawValue = value.replace(/[^0-9]/g, '')
    setFieldValue(field, rawValue)

    const updatedValues = { ...values, [field]: rawValue }
    const total =
      (Number(updatedValues.base_salary) || 0) +
      (Number(updatedValues.cash_bonus) || 0) +
      (Number(updatedValues.stock_grant) || 0)

    const payload = {
      ...updatedValues,
      totalSalary: total,
    }
    debouncedDispatch(payload)
  }

  const handleDropdownChange = (
    selected: any,
    setFieldValue: any,
    values: any,
    total: number,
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

    const payload = {
      ...values,
      role: roleValue,
      totalSalary: total,
      selectedCompanies: [],
    }
    dispatch(setExpectedSalary(payload))

    if (roleValue) {
      fetchCompanies(roleValue, '', true) // Show loader when role changes
    }
  }

  const formatCurrency = (val: string) => {
    if (!val) return ''
    return val.startsWith('$') ? val : `$${val}`
  }

  return (
    <div>
      <Formik
        initialValues={initialValues}
        // validationSchema={validationSchema}
        onSubmit={() => {}}
        enableReinitialize
      >
        {({ values, setFieldValue }) => {
          const total =
            (Number(values.base_salary) || 0) +
            (Number(values.cash_bonus) || 0) +
            (Number(values.stock_grant) || 0)

          return (
            <Form name="current-salary-form">
              <ScrollToFieldError />
              <Card className={`p-4 rounded-0 border-0 ${styles.form_card}`}>
                <h3 className="fw-semibold fs-24">1. Role & Salary Details</h3>
                <Card.Body className="ps-0 border-0 rounded-0">
                  <div className="myaccount_form row">
                    {/* Role */}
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
                          handleDropdownChange(
                            selected,
                            setFieldValue,
                            values,
                            total,
                          )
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

                    {[
                      { field: 'base_salary', label: 'base salary' },
                      { field: 'cash_bonus', label: 'cash bonus' },
                      { field: 'stock_grant', label: 'stock grant' },
                    ].map(({ field, label }) => (
                      <div
                        key={field}
                        className="form-floating form-group col-md-6"
                      >
                        <Field
                          type="text"
                          className="form-control act-border-gray fs-18"
                          name={field}
                          value={formatCurrency(values[field as SalaryField])} // cast safely
                          onChange={(e: any) =>
                            handleFieldChange(
                              field as SalaryField,
                              e.target.value,
                              setFieldValue,
                              values,
                            )
                          }
                          placeholder=" "
                        />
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

                  {/* Total */}
                  <div
                    className={`mt-3 p-4 ${styles.salary_summary} comparisonHeading`}
                  >
                    <h5 className={`m-0 fw-semibold ${styles.salary_text}`}>
                      We take it that your approx annual salary is{' '}
                      <span
                        className={`${styles.salary_amount} linearheading_act-textgradient--pri__B9yPO fw-semibold`}
                      >
                        ${total.toLocaleString()}
                      </span>
                    </h5>
                  </div>
                </Card.Body>
              </Card>

              {/* Companies */}
              <Card
                className={`mt-4 p-4 pb-3 border-0 rounded-0 ${styles.form_card_box}`}
              >
                <h4 className="fw-semibold fs-24">
                  2. Select companies you want to compare with{' '}
                  <WarningSign
                    message={' Select minimum of 6 companies for comparison.'}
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
                      id="current-company-info"
                    >
                      <div style={{ top: '3x' }} className="position-absolute">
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
                        id="search"
                        autoComplete="off"
                        value={searchInput}
                        placeholder=" "
                        onChange={(e: any) => {
                          setSearchInput(e.target.value)
                          debouncedSetSearch(e.target.value)
                        }}
                        disabled={!values.role}
                      />
                      <label
                        htmlFor="floatingInput"
                        className="form-label fs-16 mt-2 mx-4"
                      >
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
                          ).map((c: string) => (
                            <span key={c} className={styles.selectedTag}>
                              <span className={styles.label}>{c}</span>
                              <button
                                type="button"
                                onClick={() => handleCheckboxChange(c, values)}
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
                            <span
                              onClick={() => setExpanded(false)}
                              className="mt-3 text-primary"
                              style={{ cursor: 'pointer' }}
                            >
                              Show less
                            </span>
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
                  className={`mt-3 p-3 border-0 rounded-0 ${styles.form_card_box}`}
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

export default ExpectedSalary
