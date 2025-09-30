import React, { useEffect, useState, useContext } from 'react'
import { Accordion, Card, FormCheck } from 'react-bootstrap'
import * as Yup from 'yup'
import { ErrorMessage, Field, Form, Formik } from 'formik'
// import { CustomDropdown } from '../../customDropdown'
import styles from '../Salarycomparison/Common/Comparison.module.scss'
import ModalOverlay from '../Onboarding/Common/screenOverlay'
import { useRouter } from 'next/router'
import { CommonContext } from '../Components/Common/GlobalContext'
import ScrollToFieldError from '../Components/Common/ScrollToFieldError'
import { scrollTop } from '../Components/Common/Methods'
import WarningSign from '../Components/Common/WarningSign'
import { CustomDropdown } from '../Components/customDropdown'

interface StaticValueProps {
  desc: string
  value: any
}

const CurrentSalary = ({
  data,
  savedData,
  curCompany,
  selectedCompanies = [],
  setSelectedCompanies,
}: any) => {
  const router = useRouter()
  const options = data?.options?.roles || []
  console.log('--opt--', options)
  const initialValues = {
    firstname: savedData?.first_name,
    lastname: savedData?.last_name,
    phone: savedData?.mobile?.startsWith('+')
      ? savedData?.mobile
      : `+1${savedData?.mobile ? savedData?.mobile : ''}`,
    location: curCompany?.location,
    teamsize: curCompany?.team_size,
    dirteamsize: curCompany?.direct_team_size,
  }

  const { userDetails } = useContext(CommonContext)
  const [role, setRole] = React.useState<any>()

  const defaultValues =
    curCompany?.role === 'CEO'
      ? [{ label: 'CEO', value: 'CEO' }]
      : options?.filter((va: any) => va.value === curCompany?.role)

  React.useEffect(() => {
    if (defaultValues?.length) {
      setRole(defaultValues)
    }
  }, [curCompany?.role])
  const validationSchema = Yup.object({
    role: Yup.string()
      .required('Enter your first name')
      .matches(
        /^[A-Za-z\s]+$/,
        'First name must contain only alphabetic characters',
      )
      .min(3, 'First name must be at least 3 characters')
      .max(50, 'First name must be less than 50 characters'),

    base_salary: Yup.string()
      .required('Enter your annual base salary')
      .matches(
        /^[A-Za-z\s]+$/,
        'Last name must contain only alphabetic characters',
      )
      .min(3, 'Last name must be at least 3 characters')
      .max(50, 'Last name must be less than 50 characters'),

    cash_bonus: Yup.string()
      .required('Enter your phone number')
      .matches(
        /^(?:\+1)?\d{10}$/,
        'Phone number must be 10 digits long or start with +1 followed by 10 digits',
      )
      .test(
        'not-all-identical',
        'Phone number cannot have all identical digits',
        (value) => {
          if (value.startsWith('+1')) {
            const digits = value.slice(2).replace(/\D/g, '') // Remove non-digit characters after +1
            return !/^(\d)\1{9}$/.test(digits) // Check if all 10 digits after +1 are identical
          } else {
            const digits = value.replace(/\D/g, '') // Remove non-digit characters
            return !/^(\d)\1{9}$/.test(digits) // Check if all 10 digits are identical
          }
        },
      ),

    location: Yup.string().required('Enter your Location'),
    teamsize: Yup.number()
      .required('Enter Team size')
      .min(1, 'Add valid number'),
    dirteamsize: Yup.number()
      .required('Enter Direct Team size')
      .min(1, 'Add valid number'),
  })

  const onSubmit = (values: any) => {
    const formData = new FormData()
    formData.append('first_name', values.firstname)
    formData.append('last_name', values.lastname)
    formData.append('mobile', values.phone)
    formData.append('location', values.location)
    // formData.append('company', values.company);
    if (image) {
      formData.append('user_profile', image)
    }
    formData.append('team_size', values.teamsize)
    formData.append('direct_team_size', values.dirteamsize)
    //setLoading(true);
    // changeCurrentDetails(formData)
    //   .then((res) => {
    //     showToast(res.data.message, 'success')
    //     // updateUserdetails()
    //     if (window.location.hash === '#current-company-info') {
    //       router.push('/executive-dashboard/portfolio')
    //     } else {
    //       setTimeout(() => {
    //         window.location.reload()
    //       }, 800)
    //       //router.reload();
    //     }
    //   })
    //   .catch((err) => showToast(err.message))
    // .finally(() => setLoading(false));
  }

  const [image, setImage] = useState<any>(null)

  //console.log('imageeee', image)

  const [loading, setLoading] = useState(false)
  const [searchtext, setSearchtext] = useState('')
  const [optionsData, setOptionsData] = useState<any[]>()
  const [isCompanyLoading, setIsCompanyLoading] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  useEffect(() => {
    const hash = window.location.hash
    if (hash) {
      const element = document.getElementById(hash.substring(1))
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }, [])

  //   const [selectedCompanies, setSelectedCompanies] = useState<string[]>([])
  const [searchText, setSearchText] = useState('')
  // 👉 Static company list for now (later replace with API)
  const companyList = [
    'Man Industries (India) Ltd',
    'Manaksia Ltd',
    'Manaksia Aluminium Company',
    'Mangal Iron Pvt Ltd',
    'Mangalam Cement Ltd',
    'Manappuram Finance Ltd',
  ]

  // Filter companies based on search text
  const filteredCompanies = companyList.filter((c) =>
    c.toLowerCase().includes(searchText.toLowerCase()),
  )

  const handleCheckboxChange = (company: string) => {
    // update parent's state directly
    setSelectedCompanies((prev: string[]) =>
      prev.includes(company)
        ? prev.filter((c) => c !== company)
        : [...prev, company],
    )
    setSearchText('')
  }

  const [expanded, setExpanded] = useState(false) // controls show more/less

  // limit shown companies
  const visibleCompanies = expanded
    ? selectedCompanies
    : selectedCompanies.slice(0, 5)

  const hiddenCount = selectedCompanies.length - visibleCompanies.length

  return (
    <div>
      <Formik
        enableReinitialize
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        {({ setFieldValue, values, errors }) => (
          <Form>
            <ScrollToFieldError />
            <Card className={`p-4 rounded-0 border-0 ${styles.form_card}`}>
              <h3 className="fw-semibold fs-24">1.Role & Salary Details</h3>
              <Card.Body className="px-0">
                <div className="myaccount_form row">
                  <div className="form-floating form-group col-md-6">
                    <CustomDropdown
                      placeholder="Select your role title *"
                      className={`${styles.dropdownstyle}`}
                      values={role}
                      onChange={(selected: any) => {
                        selected.length > 0 && setRole(selected)
                      }}
                      options={options}
                      labelShow
                      searchable={false}
                    />
                    <ErrorMessage
                      className="error"
                      name="first_name"
                      component="div"
                    />
                  </div>
                  <div className="form-floating form-group col-md-6">
                    <Field
                      type="text"
                      className="form-control act-border-gray fs-18"
                      name="lastname"
                      id="lastname"
                      autoComplete="off"
                      placeholder=" "
                    />
                    <label htmlFor="floatingInput" className="form-label fs-20">
                      Enter your annual base salary{' '}
                      <span className="text-danger">* </span>
                    </label>
                    <ErrorMessage
                      className="error"
                      name="lastname"
                      component="div"
                    />
                  </div>
                  <div className={`form-group col-md-6`}>
                    <CustomDropdown
                      placeholder="Select Role"
                      className={`${styles.dropdownstyle}`}
                      values={role}
                      onChange={(selected: any) => {
                        setFieldValue('designation', selected[0]?.value)
                        setRole(selected)
                      }}
                      options={options}
                      labelShow
                      searchable={false}
                    />
                    <ErrorMessage
                      className="error"
                      name="designation"
                      component="div"
                    />
                  </div>
                  <div className="form-floating form-group col-md-6">
                    <Field
                      type="text"
                      className="form-control act-border-gray fs-20"
                      name="phone"
                      id="phone"
                      autoComplete="off"
                      placeholder=" "
                      //   onChange={(e: any) => handlePhoneChange(e, setFieldValue)}
                    />
                    <label htmlFor="floatingInput" className="form-label fs-20">
                      Phone Number <span className="text-danger">* </span>
                    </label>
                    <ErrorMessage
                      className="error"
                      name="phone"
                      component="div"
                    />
                  </div>
                  <div className="d-flex">
                    <div className="form-floating form-group col-md-6">
                      <div className="static-text">Email</div>
                      <p className="fs-20 fw-medium txt-primary">
                        {data?.email}
                        <span className="m-2"></span>
                      </p>
                    </div>
                    {/* <Image src={EditIcon} alt="" className={styles.edit} /> */}
                  </div>
                </div>
              </Card.Body>
            </Card>
            <Card
              className={`mt-4 p-4 pb-3 security_tab border-0 rounded-0 mb-4 ${styles.form_card_box}`}
            >
              <h4 className="fw-semibold fs-24">
                2.Select companies you want to compare with{' '}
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
                      className="form-floating form-group col-md-12"
                      id="current-company-info"
                    >
                      <Field
                        type="text"
                        className="form-control act-border-gray fs-20"
                        name="search"
                        id="search"
                        autoComplete="off"
                        value={searchText}
                        placeholder=" "
                        onChange={(e: any) => {
                          setSearchText(e.target.value)
                          scrollTop() // scrolls to top when typing
                        }}
                      />
                      <label
                        htmlFor="floatingInput"
                        className="form-label fs-20"
                      >
                        Search companies <span className="text-danger">* </span>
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
                          {visibleCompanies.map((c: string) => (
                            <span key={c} className={styles.selectedTag}>
                              {c}
                              <button
                                type="button"
                                onClick={() => handleCheckboxChange(c)}
                                className="bg-transparent border-0"
                              >
                                ✕
                              </button>
                            </span>
                          ))}

                          {/* Show +N or Show less */}
                          {hiddenCount > 0 && !expanded && (
                            <span
                              onClick={() => setExpanded(true)}
                              style={{ cursor: 'pointer' }}
                            >
                              +{hiddenCount}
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
                    </div>
                  </Form>
                </Formik>
              </Card.Body>
            </Card>

            {/* Results Card - shown only when searching */}
            {searchText && (
              <Card
                className={`mt-3 p-3 border-0 rounded-0 ${styles.form_card_box}`}
              >
                <p className="text-muted fs-14 mb-3">
                  We have {filteredCompanies.length} companies based on the
                  selected role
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
                        onChange={() => handleCheckboxChange(company)}
                      />
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </Form>
        )}
      </Formik>
      {loading && <ModalOverlay />}
    </div>
  )
}
export default CurrentSalary
