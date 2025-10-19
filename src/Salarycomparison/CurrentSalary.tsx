import React, { useMemo } from 'react'
import { Card } from 'react-bootstrap'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import styles from '../Salarycomparison/Common/Comparison.module.scss'
import { CustomDropdown } from '../Components/customDropdown'
import { debounce } from 'lodash'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../stores/slices/configureStore'
import { setCurrentSalary } from '../stores/slices/salarySlice'
import ScrollToFieldError from '../Components/Common/ScrollToFieldError'
import CompanySearch from './Common/CompanySearch'

type SalaryField = 'base_salary' | 'cash_bonus' | 'stock_grant'

interface SalaryFormValues {
  base_salary: string
  cash_bonus: string
  stock_grant: string
  role: string
  totalSalary: number
  selectedCompanies: string[]
  companySearch: string // Add this field

}

const CurrentSalary = ({ data, curCompany }: any) => {
  console.log("--data--",data)
  const dispatch = useDispatch()
  const options = data?.options?.roles || []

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
        companySearch: currentSalary.companySearch || '', // Add this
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
      companySearch: '', // Add this
    }
  }

  const initialValues: SalaryFormValues = getInitialValues()

  const selectedCompanies = currentSalary?.selectedCompanies || []

  // Debounced redux dispatcher
  const debouncedDispatch = useMemo(
    () => debounce((payload) => dispatch(setCurrentSalary(payload)), 700),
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

  const handleCompaniesChange = (
    companies: any,
    values: SalaryFormValues,
    // setFieldValue?: any
  ) => {
    const total = calculateTotal(values)
    const payload = {
      ...values,
      totalSalary: total,
      selectedCompanies: companies,
    }
    dispatch(setCurrentSalary(payload))
  }

  const handleRoleClear = (setFieldValue: any, values: SalaryFormValues) => {
    setFieldValue('role', '')
    setFieldValue('companySearch', '') // Clear search when role is cleared
    const total = calculateTotal(values)
    const payload = {
      ...values,
      role: '',
      companySearch: '',
      totalSalary: total,
      selectedCompanies: [],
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

  const handleFieldClear = (
    field: SalaryField,
    setFieldValue: any,
    values: SalaryFormValues,
  ) => {
    setFieldValue(field, '')
    const updatedValues = {
      ...values,
      [field]: '',
    }
    const total = calculateTotal(updatedValues)
    const payload = {
      ...updatedValues,
      totalSalary: total,
    }
    dispatch(setCurrentSalary(payload))
  }

  const handleSearchChange = (
    value: string,
    setFieldValue: any,
    values: SalaryFormValues
  ) => {
    setFieldValue('companySearch', value)
    
    const payload = {
      ...values,
      companySearch: value,
    }
    // Use debounced dispatch for search to avoid too many updates
    debouncedDispatch(payload)
  }

  const handleSearchClear = (
    setFieldValue: any,
    values: SalaryFormValues
  ) => {
    setFieldValue('companySearch', '')
    
    const payload = {
      ...values,
      companySearch: '',
    }
    dispatch(setCurrentSalary(payload))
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

    const total = calculateTotal(values)
    const payload = {
      ...values,
      role: roleValue,
      totalSalary: total,
      selectedCompanies: [],
      companySearch: '', // Clear search when role changes
    }
    dispatch(setCurrentSalary(payload))
  }

  const salaryFields = [
    { field: 'base_salary' as SalaryField, label: 'base salary' },
    { field: 'cash_bonus' as SalaryField, label: 'cash bonus' },
    { field: 'stock_grant' as SalaryField, label: 'value of stock grant' },
  ]

  return (
    <div>
      <Formik
        initialValues={initialValues}
        onSubmit={() => {}}
        enableReinitialize={false}
      >
        {({ values, setFieldValue }) => {
          const total = calculateTotal(values)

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

              <CompanySearch
                role={values.role}
                selectedCompanies={selectedCompanies}
                onCompaniesChange={(companies: any) =>
                  handleCompaniesChange(companies, values)
                }
                searchValue={values.companySearch}
                onSearchChange={(value: string) => 
                  handleSearchChange(value, setFieldValue, values)
                }
                onSearchClear={() => 
                  handleSearchClear(setFieldValue, values)
                }
                title="2. Select companies you want to compare with"
              />
            </Form>
          )
        }}
      </Formik>
    </div>
  )
}

export default CurrentSalary