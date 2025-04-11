import React, { useEffect, useState, useContext } from 'react'
import { Accordion, Card } from 'react-bootstrap'
import * as Yup from 'yup'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import { CustomDropdown } from '../../customDropdown'
import styles from '../Myaccount.module.scss'
import ImageDropZone from '../../Common/imageDropZone'
import {
  changeCurrentDetails,
  deletePrevCompany,
} from '../../../pages/api/dashboard'
import { showToast } from '../../Common/Methods'
import ModalOverlay from '../../../Onboarding/Common/screenOverlay'
import { updateUserdetails } from '../../../pages/api/onboarding'
import {
  searchCompanyData,
  searchLocationData,
} from '../../../pages/api/companiesLite'
import DynamicForm from './PrevCompanyInfo'
import { useRouter } from 'next/router'
import { CommonContext } from '../../Common/GlobalContext'
import EditIcon from '../../../../public/images/svg/EditIcon.svg'
import Image from 'next/image'
import ScrollToFieldError from '../../Common/ScrollToFieldError'

interface StaticValueProps {
  desc: string
  value: any
}

const PersonalInfo = ({
  data,
  savedData,
  curCompany,
  setCurStatusChanged,

  setActiveTab,
}: any) => {
  const router = useRouter()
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

  const validationSchema = Yup.object({
    firstname: Yup.string()
      .required('Enter your first name')
      .matches(
        /^[A-Za-z\s]+$/,
        'First name must contain only alphabetic characters',
      )
      .min(3, 'First name must be at least 3 characters')
      .max(50, 'First name must be less than 50 characters'),

    lastname: Yup.string()
      .required('Enter your last name')
      .matches(
        /^[A-Za-z\s]+$/,
        'Last name must contain only alphabetic characters',
      )
      .min(3, 'Last name must be at least 3 characters')
      .max(50, 'Last name must be less than 50 characters'),

    phone: Yup.string()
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

  const [locationData, setLocationData] = useState<any>()
  useEffect(() => {
    searchLocationData().then((res: any) => {
      if (res?.data.success) {
        setLocationData(res.data.data)
      } else {
        console.log('Failed to fetch company data')
      }
    })
  }, [])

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
    changeCurrentDetails(formData)
      .then((res) => {
        showToast(res.data.message, 'success')
        updateUserdetails()
        if (window.location.hash === '#current-company-info') {
          router.push('/executive-dashboard/portfolio')
        } else {
          setTimeout(() => {
            window.location.reload()
          }, 800)
          //router.reload();
        }
      })
      .catch((err) => showToast(err.message))
    // .finally(() => setLoading(false));
  }

  const [image, setImage] = useState<any>(null)

  //console.log('imageeee', image)

  const [loading, setLoading] = useState(false)
  const [searchtext, setSearchtext] = useState('')
  const [optionsData, setOptionsData] = useState<any[]>()
  const [isCompanyLoading, setIsCompanyLoading] = useState(false)
  useEffect(() => {
    const searchVal =searchtext?.trim()
    const reqBody = {
      searchVal,
    }
    setIsCompanyLoading(true)
    searchCompanyData(reqBody).then((res: any) => {
      if (res?.data.success) {
        setOptionsData(res.data.data.results)
        setIsCompanyLoading(false)
      } else {
        console.log('Failed to fetch company data')
      }
    })
  }, [searchtext])



  const handlePhoneChange = (e: any, setFieldValue: any) => {
    let inputValue = e.target.value
    inputValue = inputValue.replace(/[^0-9+]/g, '')
    setFieldValue('phone', inputValue)
  }

  const deleteCompany = (id: string) => {
    setLoading(true)
    deletePrevCompany(id)
      .then((res) => {
        showToast(res.data.message, 'success')
        //setCurStatusChanged(true)
        setCurStatusChanged((prev: any) => !prev)
      })
      .catch((err) => showToast(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    const hash = window.location.hash
    if (hash) {
      const element = document.getElementById(hash.substring(1))
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }, [])

  const StaticValue: React.FC<StaticValueProps> = ({ desc, value }) => {
    const formatDate = (dateString: string) => {
      const [year, month, day] = dateString.split('T')[0].split('-')
      return `${month}/${day}/${year}`
    }
    const formattedValue =
      desc === 'Start Date' || desc === 'End Date' ? formatDate(value) : value
    // const formattedValue = String(value).replace(/_/g, ' ');

    return (
      <div className="form-floating form-group col-md-6">
        <div className="static-text">{desc}</div>
        <p className="fs-20" style={{ borderBottom: '1px solid #bcbcbe' }}>
          {formattedValue}
          {desc === 'Email' && (
            <span style={{ float: 'right' }}>
              <Image
                src={EditIcon}
                alt=""
                className={styles.edit}
                onClick={() => setActiveTab(1)}
              />
            </span>
          )}
        </p>
      </div>
    )
  }

  const options = optionsData?.map((el: any, index: number) => ({
    value: el.name,
    label: el.name,
    key: index, 
  }))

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
            <Card className="mt-4 p-4">
              <h3
                className={styles.head}
                style={{ color: '#112C61', fontWeight: '600' }}
              >
                Personal Information
              </h3>
              <Card.Body className="ps-0">
                <div className="myaccount_form row">
                  <div className="form-floating form-group col-md-6">
                    <Field
                      type="text"
                      className="form-control act-border-gray fs-18"
                      name="firstname"
                      id="firstname"
                      autoComplete="off"
                      placeholder=" "
                    />
                    <label htmlFor="floatingInput" className="form-label fs-20">
                      First Name <span className="text-danger">* </span>
                    </label>
                    <ErrorMessage
                      className="error"
                      name="firstname"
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
                      Last Name <span className="text-danger">* </span>
                    </label>
                    <ErrorMessage
                      className="error"
                      name="lastname"
                      component="div"
                    />
                  </div>
                  <StaticValue desc="Email" value={savedData?.user_email} />
                  <div
                    className="form-floating form-group col-md-6"
                    id="current-company-info"
                  >
                    <Field
                      type="text"
                      className="form-control act-border-gray fs-20"
                      name="phone"
                      id="phone"
                      autoComplete="off"
                      placeholder=" "
                      onChange={(e: any) => handlePhoneChange(e, setFieldValue)}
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
                </div>
              </Card.Body>
            </Card>
            <Card id="current-company-info" className="mt-4 p-4">
              <h3
                className="fs-24"
                style={{ color: '#112C61', fontWeight: '600' }}
              >
                Current Industry Information
              </h3>
              <Card.Body className="ps-0">
                <div className="myaccount_form row">
                  <StaticValue desc="Role" value={curCompany?.role} />
                  <StaticValue
                    desc="Current Company"
                    value={curCompany?.company_name}
                  />
                  <StaticValue
                    desc="Experience"
                    value={curCompany?.total_experience}
                  />
                  <div className="form-floating form-group col-md-6">
                    <CustomDropdown
                      placeholder={`Location *`}
                      className={`${styles.dropdownstyle}`}
                      labelShow
                      onChange={(selected: any) => {
                        setFieldValue('location', selected[0]?.value)
                      }}
                      values={[
                        { label: values.location, value: values.location },
                      ]}
                      options={
                        locationData &&
                        locationData.map((location: any) => ({
                          label: location.state,
                          value: location.state,
                        }))
                      }
                    />

                    {/* <ErrorMessage
                      className="error"
                      name="location"
                      component="div"
                    /> */}
                    {errors.location && (
                      <p className="error">{errors.location as string}</p>
                    )}
                  </div>
                  <StaticValue
                    desc="Industry"
                    value={curCompany?.industry?.replaceAll('_', ' ')}
                  />
                  <div className="form-floating form-group col-md-6">
                    <Field
                      type="number"
                      className="form-control act-border-gray fs-18"
                      name="teamsize"
                      id="teamsize"
                      autoComplete="off"
                      placeholder=" "
                    />
                    <label htmlFor="floatingInput" className="form-label fs-20">
                      Team size <span className="text-danger">* </span>
                    </label>
                    <ErrorMessage
                      className="error"
                      name="teamsize"
                      component="div"
                    />
                  </div>
                  <div className="form-floating form-group col-md-6">
                    <Field
                      type="number"
                      className="form-control act-border-gray fs-18"
                      name="dirteamsize"
                      id="dirteamsize"
                      autoComplete="off"
                      placeholder=" "
                    />
                    <label htmlFor="floatingInput" className="form-label fs-20">
                      Direct Team Size <span className="text-danger">* </span>
                    </label>
                    <ErrorMessage
                      className="error"
                      name="dirteamsize"
                      component="div"
                    />
                  </div>
                </div>
              </Card.Body>
            </Card>
            <Card className="mt-4 p-4">
              <h3
                className="fs-24"
                style={{ color: '#112C61', fontWeight: '600' }}
              >
                Previous Company Information
              </h3>
              <Card.Body className="ps-0" style={{ padding: '0px' }}>
                {savedData?.userAnswers?.length > 0 &&
                  savedData?.userAnswers
                    ?.slice(1)
                    .map((item: any, index: any) => (
                      <Accordion
                        key={index}
                        className={`${styles.previous} ${
                          index > 0 ? 'mt-3' : ''
                        }`}
                      >
                        <Accordion.Item eventKey={index + 'key'}>
                          <Accordion.Header>
                            {item.company_name}
                          </Accordion.Header>
                          <Accordion.Body>
                            <div className="myaccount_form row">
                              <StaticValue desc="Role" value={item.role} />
                              <StaticValue
                                desc="Company"
                                value={item.company_name}
                              />
                              <StaticValue
                                desc="Start Date"
                                value={item.start_date}
                              />
                              <StaticValue
                                desc="End Date"
                                value={item.end_date}
                              />
                              <StaticValue
                                desc="Location"
                                value={item.location}
                              />
                              <StaticValue
                                desc="Industry"
                                value={item.industry}
                              />
                            </div>
                            <div>
                              <button
                                onClick={() => deleteCompany(item._id)}
                                type="reset"
                                className="act-btn px-5 fs-16 act-border-pri-info"
                              >
                                Delete
                              </button>
                            </div>
                          </Accordion.Body>
                        </Accordion.Item>
                      </Accordion>
                    ))}
                <DynamicForm
                  styles={styles}
                  data={data}
                  options={options}
                  locationData={locationData}
                  setLoading={setLoading}
                  setCurStatusChanged={setCurStatusChanged}
                  setSearchtext={setSearchtext}
                  isCompanyLoading={isCompanyLoading}
                />
              </Card.Body>
            </Card>
            <ImageDropZone
              image={image}
              setImage={setImage}
              prevImg={userDetails?.user_profile}
            />
            <div
              className={`col-12 m-4 ms-0 d-flex justify-content-center ${styles.button_css_mb}`}
            >
              <button type="submit" className="act-btn act-btn-primary ">
                Save Changes
              </button>
            </div>
          </Form>
        )}
      </Formik>
      {loading && <ModalOverlay />}
    </div>
  )
}
export default PersonalInfo
