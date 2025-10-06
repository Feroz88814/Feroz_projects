import React, { useState, useContext, useCallback, useEffect } from 'react'
import { Card, FormCheck } from 'react-bootstrap'
import * as Yup from 'yup'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import styles from '../Salarycomparison/Common/Comparison.module.scss'
import ModalOverlay from '../Onboarding/Common/screenOverlay'
import { useRouter } from 'next/router'
import { CommonContext } from '../Components/Common/GlobalContext'
import ScrollToFieldError from '../Components/Common/ScrollToFieldError'
import { scrollTop } from '../Components/Common/Methods'
import WarningSign from '../Components/Common/WarningSign'
import { CustomDropdown } from '../Components/customDropdown'
import searchImg from '../../public/images/dashboard/search_icon.png'
import Image from 'next/image'
import { debounce } from 'lodash' // Import lodash debounce (or use custom debounce)
import { getCompaniesWithDesignation } from '../pages/api/salaryComparison'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../stores/slices/configureStore'
import {
  setRoleErrorMsg,
  clearRoleErrorMsg,
} from '../stores/slices/comparisonSlice'
import RoleErrorMessage from './Common/RoleErrorMessage'
// import { getUserdetails } from '../pages/api/onboarding'

const CurrentSalary = ({
  data,
  curCompany,
  selectedCompanies = [],
  setSelectedCompanies,
  onFormChange, 
  savedData,
  setCurrentFormValues,
}: any) => {
  const router = useRouter()
  const options = data?.options?.roles

  const dispatch = useDispatch()

  const roleErrorMsg = useSelector(
    (state: RootState) => state.comparison.roleErrorMsg,
  )

  // Initialize initialValues with savedData if available
  const initialValues = {
    base_salary: savedData?.base_salary || '',
    cash_bonus: savedData?.cash_bonus || '',
    stock_grant: savedData?.stock_grant || '',
    role: savedData?.role || '',
  }

  // Initialize role state based on curCompany or savedData
const [role, setRole] = useState<any>(() => {
  if (savedData?.role) {
    return [{ label: savedData.role, value: savedData.role }]
  }
  return options?.filter((va: any) => va.value === curCompany?.role) || []
})
  const validationSchema = Yup.object({
    base_salary: Yup.number()
      .typeError('Enter valid salary')
      .required('Enter your annual base salary'),
    cash_bonus: Yup.number()
      .typeError('Enter valid bonus')
      .required('Enter your annual cash bonus'),
    stock_grant: Yup.number()
      .typeError('Enter valid stock value')
      .required('Enter your annual stock grant'),
    designation: Yup.string().required('Select your role title'),
  })

  const [loading, setLoading] = useState(false)
  const [searchText, setSearchText] = useState('')
  const [expanded, setExpanded] = useState(false)
  const [companyList, setCompanyList] = useState<string[]>([])

  // Debounced API function
  const fetchCompanies = React.useCallback(
    debounce(async (role: string, search: string) => {
      if (!role) return
      try {
        setLoading(true)
        dispatch(clearRoleErrorMsg())
        const cleanRole = role.match(/\(([^)]+)\)/)?.[1] || ''
        const response = await getCompaniesWithDesignation(cleanRole, search)
        const companiesArray = response?.matching_companies || []
        if (response?.result === 0) {
          dispatch(
            setRoleErrorMsg(
              'Comparison for this role is not possible since we don’t have the required number of companies in our database. Please try another role.',
            ),
          )
          return
        }
        setCompanyList(companiesArray)
      } catch (error) {
        console.error('Error fetching companies:', error)
        setCompanyList([])
      } finally {
        setLoading(false)
      }
    }, 400),
    [],
  )

  React.useEffect(() => {
    if (role?.[0]?.value && searchText) {
      fetchCompanies(role[0].value, searchText)
    }
  }, [searchText, role, fetchCompanies])

  const filteredCompanies = companyList.filter((c) =>
    c.toLowerCase().includes(searchText.toLowerCase()),
  )

  // Debounced function to update MainForm
  const debouncedOnFormChange = useCallback(
    debounce((payload) => {
      console.log('Updating MainForm with payload:', payload) // Debugging log
      onFormChange?.(payload)
      setCurrentFormValues?.(payload)
    }, 500),
    [onFormChange, setCurrentFormValues],
  )

  // Handle company checkbox changes
  const handleCheckboxChange = (company: string, values: any) => {
    const updatedCompanies = selectedCompanies.includes(company)
      ? selectedCompanies.filter((c: string) => c !== company)
      : [...selectedCompanies, company]
    setSelectedCompanies(updatedCompanies)
    setSearchText('')

    // Calculate total salary
    const total =
      (Number(values.base_salary) || 0) +
      (Number(values.cash_bonus) || 0) +
      (Number(values.stock_grant) || 0)

    // Send updated payload to MainForm
    const payload = {
      ...values,
      totalSalary: total,
      selectedCompanies: updatedCompanies,
    }
    debouncedOnFormChange(payload)
  }

  return (
    <div>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={() => {}} // Empty onSubmit since we're using handleChange
        enableReinitialize // Allow reinitialization when savedData changes
      >
        {(formik) => {
          const { values, setFieldValue } = formik

          // Calculate total salary for display
          const total =
            (Number(values.base_salary) || 0) +
            (Number(values.cash_bonus) || 0) +
            (Number(values.stock_grant) || 0)

          const formatCurrency = (val: string) => {
            if (!val) return ''
            return val.startsWith('$') ? val : `$${val}`
          }

          // Handle field changes
          const handleFieldChange = (field: string, value: string) => {
            const rawValue = value.replace(/[^0-9]/g, '')
            setFieldValue(field, rawValue)

            // Calculate total salary
            const updatedValues = { ...values, [field]: rawValue }
            const total =
              (Number(updatedValues.base_salary) || 0) +
              (Number(updatedValues.cash_bonus) || 0) +
              (Number(updatedValues.stock_grant) || 0)

            // Send updated payload to MainForm
            const payload = {
              ...updatedValues,
              totalSalary: total,
              selectedCompanies,
            }
            debouncedOnFormChange(payload)
          }

          // Handle dropdown change
          const handleDropdownChange = (selected: any) => {
            const role = selected && selected[0]?.value ? selected[0].value : ''
            setFieldValue('role', role)
            setRole(selected)
            fetchCompanies(role, searchText)
            setSelectedCompanies([])
            const total =
              (Number(values.base_salary) || 0) +
              (Number(values.cash_bonus) || 0) +
              (Number(values.stock_grant) || 0)

            // Send updated payload to MainForm
            const payload = {
              ...values,
              role,
              totalSalary: total,
              selectedCompanies,
            }
            debouncedOnFormChange(payload)
          }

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
                        className={`${styles.dropdownstyle}`}
                        values={role}
                        onChange={handleDropdownChange}
                        options={options}
                      />

                      <ErrorMessage
                        className="error"
                        name="role"
                        component="div"
                      />
                    </div>
                    <div className="form-floating form-group col-md-6">
                      <Field
                        type="text"
                        className="form-control act-border-gray fs-18"
                        name="base_salary"
                        value={formatCurrency(values.base_salary)}
                        onChange={(e: any) =>
                          handleFieldChange('base_salary', e.target.value)
                        }
                        placeholder=" "
                      />
                      <label className="form-label fs-20">
                        Enter your annual base salary{' '}
                        <span className="text-danger">*</span>
                      </label>
                      <ErrorMessage
                        className="error"
                        name="base_salary"
                        component="div"
                      />
                    </div>

                    {/* Cash Bonus */}
                    <div className="form-floating form-group col-md-6">
                      <Field
                        type="text"
                        className="form-control act-border-gray fs-18"
                        name="cash_bonus"
                        value={formatCurrency(values.cash_bonus)}
                        onChange={(e: any) =>
                          handleFieldChange('cash_bonus', e.target.value)
                        }
                        placeholder=" "
                      />
                      <label className="form-label fs-20">
                        Enter your annual cash bonus{' '}
                        <span className="text-danger">*</span>
                      </label>
                      <ErrorMessage
                        className="error"
                        name="cash_bonus"
                        component="div"
                      />
                    </div>

                    {/* Stock Grant */}
                    <div className="form-floating form-group col-md-6">
                      <Field
                        type="text"
                        className="form-control act-border-gray fs-18"
                        name="stock_grant"
                        value={formatCurrency(values.stock_grant)}
                        onChange={(e: any) =>
                          handleFieldChange('stock_grant', e.target.value)
                        }
                        placeholder=" "
                      />
                      <label className="form-label fs-20">
                        Enter your annual value of stock grant{' '}
                        <span className="text-danger">*</span>
                      </label>
                      <ErrorMessage
                        className="error"
                        name="stock_grant"
                        component="div"
                      />
                    </div>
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

              {/* Companies Section */}
              <Card
                className={`mt-4 p-4 pb-3 security_tab border-0 rounded-0 ${styles.form_card_box}`}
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
                  <Formik initialValues={{}} onSubmit={() => {}}>
                    <Form className="myaccount_form row account_mb_padding">
                      <div
                        className={`form-floating form-group col-md-12 ${styles.searchWrapper}`}
                        id="current-company-info"
                      >
                        <div
                          style={{ top: '3x' }}
                          className="position-absolute"
                        >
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
                          value={searchText}
                          placeholder=" "
                          onChange={(e: any) => {
                            setSearchText(e.target.value)
                            scrollTop()
                          }}
                        />
                        <label
                          htmlFor="floatingInput"
                          className="form-label fs-16 mt-2 mx-4"
                        >
                          Search companies
                          <span className="text-danger">* </span>
                        </label>

                        <ErrorMessage
                          className="error"
                          name="phone"
                          component="div"
                        />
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
                                  onClick={() =>
                                    handleCheckboxChange(c, values)
                                  }
                                >
                                  ✕
                                </button>
                              </span>
                            ))}
                            {selectedCompanies.length > 5 && !expanded && (
                              <span
                                onClick={() => setExpanded(true)}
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
                  </Formik>
                </Card.Body>
              </Card>

              {searchText && (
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
                              label={company}
                              checked={selectedCompanies.includes(company)}
                              onChange={() =>
                                handleCheckboxChange(company, values)
                              }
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
      {loading && <ModalOverlay />}
    </div>
  )
}

export default CurrentSalary
