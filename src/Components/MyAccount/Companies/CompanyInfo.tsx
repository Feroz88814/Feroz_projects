import React, { useEffect, useState } from 'react'
import { Card } from 'react-bootstrap'
import * as Yup from 'yup'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import { CustomDropdown } from '../../customDropdown'
import styles from '../Myaccount.module.scss'
import ImageDropZone from '../../Common/imageDropZone'
import {
  searchCompanyLocationData,
  updateMycompany,
} from '../../../pages/api/companiesLite'
import {
  ensureHttpUrl,
  findRange,
  numberTodollars,
  showToast,
} from '../../Common/Methods'
import { getUserdetails } from '../../../pages/api/companiesOnboarding'
import RangeSlider from '../../Common/rangeInput'
import DynamicCompanies from '../../DynamicCompanies'
import ScrollToFieldError from '../../Common/ScrollToFieldError'

//import axios from 'axios'

const CompanyInfo = ({
  companydata,
  data,
  postdata,
  // setLoading,
  // setReload,
  // setActiveTab,
}: any) => {
  const [image, setImage] = useState<any>()
  const [typebusiness, setTypeBusiness] = useState([
    {
      value: companydata?.company_type,
      label: companydata?.company_type,
    },
  ])

  const [location, setLocation] = useState<any>([
    {
      value: companydata?.location,
      label: companydata?.location,
    },
  ])
  const [industry, setIndustry] = useState([
    {
      value: companydata?.industry_group,
      label: companydata?.industry_group,
    },
  ])

  const initialValues = {
    company_name: companydata?.company_name,
    location: companydata?.location,
    company_type: companydata?.company_type,
    industry_group: companydata?.industry_group,
    website_url: companydata?.website_url
      ? ensureHttpUrl(companydata?.website_url)
      : '',
    about_redback_networks: companydata?.about_redback_networks,
    ceo_name: companydata?.ceo_name,
  }
  const options = [
    { value: 'Pubilc', label: 'Public' },
    { value: 'Private', label: 'Private' },
  ]
  const industryOptions = data[1]?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({
      value: el.items,
      label: el.items,
    }),
  )
  console.log(postdata, 'postdatapostdata')
  const validationSchema = Yup.object({
    company_name: Yup.string().required('Enter your company name'),
    website_url: Yup.string()
      .url('Invalid URL format')
      .required('Company website is required'),
    location: Yup.string().required('Enter your location'),
    company_type: Yup.string().required('Choose your type of business'),
    industry_group: Yup.string().required('Choose your industry'),
    about_redback_networks: Yup.string()
      .required('Write about you company')
      .min(50, 'Description must be at least 50 characters')
      .max(1000, 'Description must be less than 1000 characters'),
    ceo_name: Yup.string().required('CEO name is required'),
  })

  const convertDollars = (dollars: any, unit: any) => {
    if (unit === 'K') {
      return dollars * 1000
    } else if (unit === 'Mn') {
      return dollars * 1000000
    } else if (unit === 'Bn') {
      return dollars * 1000000000
    } else if (unit === '') {
      return dollars
    }
  }
  const defaultRevenue = companydata?.annual_revenue as number

  const rcsliderOptions1 = postdata[6]?.onboardingOption
  const revenue = rcsliderOptions1?.map((va: any, index: any) => {
    return {
      ...va,
      min: convertDollars(va?.min, va?.unit_for_min),
      max: convertDollars(va?.max, va?.unit_for_max),
      steps: index === 0 ? 10 : index === 1 ? 250 : 50,
    }
  })

  const defaultOption = findRange(defaultRevenue, revenue)
  const [sliderValue, setSliderValue] = useState<any>(defaultRevenue)

  const [selectedOption, setSelectedOption] = useState(
    defaultOption?.label || revenue?.[0].label,
  )
  const [selectedRange, setSelectedRange] = useState(
    defaultOption || revenue?.[0],
  )

  const handleSliderChange = (value: any) => {
    setSliderValue(value)
  }

  const handleOptionClick = (option: any) => {
    setSelectedOption(option.label)
    setSelectedRange(option)
    setSliderValue(option.min as number)
    //setActiveUnit(option.unit_for_min)
  }
  const companyOperates = postdata[5]?.onboardingOption[0]
  const [sliderValue1, setSliderValue1] = useState<any>(
    companydata?.company_operates_in || companyOperates.min,
  )

  const handleSliderChange1 = (value: any) => {
    setSliderValue1(value)
  }

  const [text, setText] = useState<any>(companydata?.company_overview || '')
  const [charCount, setCharCount] = useState<number>(
    100 - companydata?.company_overview?.length,
  )
  const handleChangeText = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const inputText = event.target.value
    if (inputText.length <= 100) {
      setText(inputText)
      setCharCount(100 - inputText.length)
    }
  }

  const noofEmpy = postdata[3]?.onboardingOption
  const [selectedOption1, setSelectedOption1] = useState(noofEmpy?.[0].label)
  const [selectedRange1, setSelectedRange1] = useState(noofEmpy?.[0])
  const [sliderValue2, setSliderValue2] = useState<any>(
    companydata?.employee_count || noofEmpy?.[0].min,
  )
  const handleOptionClick1 = (option: any) => {
    setSelectedOption1(option.label)
    setSelectedRange1(option)
    setSliderValue2(option.min as number)
    //setActiveUnit(option.unit_for_min)
  }
  const handleSliderChange2 = (value: any) => {
    setSliderValue2(value)
  }

  const reportingCount = postdata[2]?.onboardingOption[0]
  const [sliderValue3, setSliderValue3] = useState<any>(
    companydata?.employee_reporting_ceo || reportingCount.min,
  )

  const handleSliderChange3 = (value: any) => {
    setSliderValue3(value)
  }
  const revenueGrowth = {
    ...postdata[1]?.onboardingOption[0],
  }
  const selectedRange2 = revenueGrowth
  const [sliderValue4, setSliderValue4] = useState<any>(
    companydata?.revenue_growth || revenueGrowth.min,
  )

  const handleSliderChange4 = (value: any) => {
    setSliderValue4(value)
  }
  const onSubmit = (values: any) => {
    const reqBody = {
      ...values,
      location: location?.[0]?.value,
      industry_group: industry?.[0]?.value,
      ...(image ? { company_logo: image } : {}),
      annual_revenue: sliderValue,
      company_operates_in: sliderValue1,
      ceo_name: values.ceo_name,
      company_overview: text || '',
      employee_count: sliderValue2,
      employee_reporting_ceo: sliderValue3,
      revenue_growth: sliderValue4,
    }
    // setLoading(true)
    updateMycompany(reqBody)
      .then((res: any) => {
        if (res?.data.success) {
          getUserdetails()
          showToast('Profile updated successfully', 'success')
          //setReload(true)
          setTimeout(() => {
            window.location.reload()
          }, 800)
          // setTimeout(() => {
          //   setActiveTab(1)
          // }, 100)
        } else {
          showToast('Something went wrong, please try again later')
        }
      })
      .catch((err) => showToast(err.message))
    //.finally(() => setLoading(false))
  }
  const [locationData, setLocationData] = useState<any>()
  useEffect(() => {
    searchCompanyLocationData().then((res: any) => {
      if (res?.data.success) {
        setLocationData(res.data.data)
      } else {
        console.log('Failed to fetch company data')
      }
    })
  }, [])

  const [companyName, setCompanyName] = useState([
    {
      value: companydata?.company_name,
      label: companydata?.company_name,
    },
  ])

  return (
    <div>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        {({ setFieldValue }) => (
          <Form>
            <ScrollToFieldError />
            <Card className="mt-4 p-4">
              <h3 className={styles.head}>Company Information</h3>
              <Card.Body className="px-0">
                <div className="myaccount_form row">
                  <div className="col-md-6">
                    <DynamicCompanies
                      values={companyName}
                      setValues={setCompanyName}
                      onChange={(selected: any) => {
                        setCompanyName(selected)
                        setFieldValue(
                          'company_name',
                          selected[0]?.value || null,
                        )
                      }}
                    />
                    <ErrorMessage
                      className="error"
                      name="company_name"
                      component="div"
                    />
                  </div>

                  <div
                    className={`form-floating form-group customStyle col-md-6`}
                  >
                    <Field
                      name="location"
                      render={({ field }: any) => (
                        <CustomDropdown
                          {...field}
                          placeholder="Location*"
                          className={`${styles.dropdownstyle}`}
                          values={location}
                          onChange={(selected: any) => {
                            setLocation(selected),
                              setFieldValue(
                                'location',
                                selected[0]?.value || null,
                              )
                          }}
                          options={
                            locationData &&
                            locationData.map((location: any) => ({
                              label: location.state,
                              value: location.state,
                            }))
                          }
                          labelShow
                        />
                      )}
                    />

                    <ErrorMessage
                      className="error"
                      name="location"
                      component="div"
                    />
                  </div>
                  <div className={`form-group col-md-6`}>
                    <Field
                      name="company_type"
                      render={({ field }: any) => (
                        <CustomDropdown
                          {...field}
                          placeholder="Type of Business*"
                          className={`${styles.dropdownstyle}`}
                          values={typebusiness}
                          onChange={(selected: any) => {
                            setTypeBusiness(selected)
                            setFieldValue(
                              'company_type',
                              selected[0]?.value || null,
                            )
                          }}
                          options={options}
                          labelShow
                        />
                      )}
                    />
                    <ErrorMessage
                      className="error"
                      name="company_type"
                      component="div"
                    />
                  </div>

                  <div className={`form-group col-md-6`}>
                    <Field
                      name="industry_group"
                      render={({ field }: any) => (
                        <CustomDropdown
                          {...field}
                          placeholder="Industry*"
                          className={`${styles.dropdownstyle}`}
                          values={industry}
                          onChange={(selected: any) => {
                            setIndustry(selected),
                              setFieldValue(
                                'industry_group',
                                selected[0]?.value || null,
                              )
                          }}
                          options={industryOptions}
                          labelShow
                        />
                      )}
                    />
                    <ErrorMessage
                      className="error"
                      name="industry_group"
                      component="div"
                    />
                  </div>

                  <div className="form-floating form-group col-md-6">
                    <Field
                      type="text"
                      className="form-control act-border-gray fs-20"
                      name="website_url"
                      id="website_url"
                      autocomplete="off"
                      placeholder=" "
                    />
                    <label htmlFor="floatingInput" className="form-label fs-20">
                      Website URL *
                    </label>
                    <ErrorMessage
                      className="error"
                      name="website_url"
                      component="div"
                    />
                  </div>

                  <div className="form-floating form-group col-md-12">
                    <Field
                      component="textarea"
                      className={`${styles.textarea} fs-18 p-2`}
                      name="about_redback_networks"
                      id="about_redback_networks"
                      row={4}
                      maxLength={100}
                      placeholder="Enter your message here"
                    />
                    <label
                      htmlFor="floatingInput"
                      className="form-label fs-20"
                      style={{ fontSize: '0.9rem' }}
                    >
                      About your company *
                    </label>
                    <ErrorMessage
                      className="error"
                      name="about_redback_networks"
                      component="div"
                    />
                  </div>

                  <div className={`${styles.company_info} col-md-6`}>
                    <label htmlFor="floatingInput" className="form-label">
                      Your company annual revenue is:
                    </label>
                    <div className="d-flex gap-2">
                      {revenue?.map((option: any) => (
                        <label
                          key={option.label}
                          className={`${
                            styles.act_selectionlabel
                          } act-radiolabel ${
                            selectedOption === option.label
                              ? 'act-selectionlabel-checked'
                              : ''
                          }`}
                        >
                          <input
                            type="radio"
                            name="onboardingOption"
                            value={option.label}
                            checked={selectedOption === option.label}
                            onChange={() => {
                              handleOptionClick(option)
                            }}
                          />
                          {option.label}
                        </label>
                      ))}
                    </div>
                    <div className="form-floating form-group act-bgtransparent mt-5 mb-3 px-2 me-xl-5 pe-xl-5 col-md-10">
                      <RangeSlider
                        min={parseInt(selectedRange?.min)}
                        max={
                          selectedRange?.max === '1'
                            ? 1000
                            : parseInt(selectedRange?.max)
                        }
                        value={sliderValue}
                        onChange={handleSliderChange}
                        unit={'MN'}
                        format={'dollars'}
                        dollarIcon={'$'}
                        step={convertDollars(selectedRange?.steps, 'Mn')}
                      />
                      <div className="d-flex justify-content-between mt-1">
                        <span>
                          {parseInt(numberTodollars(selectedRange?.min))}{' '}
                          {selectedRange?.unit_for_min}{' '}
                        </span>
                        <span>
                          {parseInt(numberTodollars(selectedRange?.max))}{' '}
                          {selectedRange?.unit_for_max}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className={`${styles.company_info} col-md-6`}>
                    <label htmlFor="floatingInput" className="form-label">
                      Your company operates in:
                    </label>

                    <div className="orm-floating form-group act-bgtransparent my-3 me-xl-5 pe-xl-5 col-md-10">
                      <RangeSlider
                        min={parseInt(companyOperates?.min)}
                        max={
                          companyOperates?.max === '1'
                            ? 1000
                            : parseInt(companyOperates?.max)
                        }
                        value={sliderValue1}
                        onChange={handleSliderChange1}
                        unit=""
                      />
                      <div className="d-flex justify-content-between mt-1">
                        <span>
                          {companyOperates?.min} {companyOperates?.unit_for_min}{' '}
                        </span>
                        <span>
                          {companyOperates?.max} {companyOperates?.unit_for_max}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className={`${styles.company_info} col-md-6`}>
                    <label htmlFor="floatingInput" className="form-label">
                      Number of employees in your company:
                    </label>
                    <div className="d-flex gap-2">
                      {noofEmpy?.map((option: any) => (
                        <label
                          key={option.label}
                          className={`${
                            styles.act_selectionlabel
                          } act-radiolabel ml-2 ${
                            selectedOption1 === option.label
                              ? 'act-selectionlabel-checked'
                              : ''
                          }`}
                        >
                          <input
                            type="radio"
                            name="onboardingOption"
                            value={option.label}
                            checked={selectedOption1 === option.label}
                            onChange={() => {
                              handleOptionClick1(option)
                            }}
                          />
                          {option.label}
                        </label>
                      ))}
                    </div>
                    <div className="orm-floating form-group act-bgtransparent mt-5 me-xl-5 pe-xl-5">
                      <RangeSlider
                        min={parseInt(selectedRange1?.min)}
                        max={parseInt(selectedRange1?.max)}
                        value={sliderValue2}
                        onChange={handleSliderChange2}
                        unit=""
                      />
                      <div className="d-flex justify-content-between mt-1">
                        <span>{selectedRange1?.min}</span>
                        <span>{selectedRange1?.max}</span>
                      </div>
                    </div>
                  </div>

                  <div className={`${styles.company_info} col-md-6`}>
                    <label htmlFor="floatingInput" className="form-label">
                      What is the Revenue Growth (CAGR) of your company for the
                      past 3 years?
                    </label>

                    <div className="orm-floating form-group act-bgtransparent my-3 me-xl-5 pe-xl-5 col-md-10">
                      <RangeSlider
                        min={parseInt(selectedRange2.min)}
                        max={
                          selectedRange2.max === '1'
                            ? 1000
                            : parseInt(selectedRange2.max)
                        }
                        value={sliderValue4}
                        onChange={handleSliderChange4}
                        unit={selectedRange2.unit_for_min}
                      />
                      <div className="d-flex justify-content-between mt-1">
                        <span>
                          {selectedRange2.min} {selectedRange2.reportingCount}{' '}
                        </span>
                        <span>
                          {selectedRange2.max} {selectedRange2.reportingCount}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className={`${styles.company_info} col-md-6`}>
                    <label htmlFor="floatingInput" className="form-label">
                      Number of employees reporting to the CEO (C-Suite):
                    </label>

                    <div className="orm-floating form-group act-bgtransparent my-3 me-xl-5 pe-xl-5 col-md-10">
                      <RangeSlider
                        min={parseInt(reportingCount.min)}
                        max={
                          noofEmpy.max === '1'
                            ? 1000
                            : parseInt(reportingCount.max)
                        }
                        value={sliderValue3}
                        onChange={handleSliderChange3}
                        unit=""
                      />
                      <div className="d-flex justify-content-between mt-1">
                        <span>
                          {reportingCount.min} {reportingCount.reportingCount}{' '}
                        </span>
                        <span>
                          {reportingCount.max} {reportingCount.reportingCount}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className={`${styles.company_info} col-md-6`}>
                    <label htmlFor="floatingInput" className="form-label">
                      The CEO leading your company is:*
                    </label>

                    <div className="form-floating form-group act-bgtransparent my-3 me-xl-5 pe-xl-5 col-md-10">
                      <div className="form-floating form-group">
                        <Field
                          type="text"
                          className="form-control act-border-gray fs-20"
                          name="ceo_name"
                          id="ceo_name"
                          placeholder="CEO’s Name"
                        />
                        <label
                          htmlFor="floatingInput"
                          className="form-label fs-20"
                        >
                          CEO’s Name
                        </label>
                        <ErrorMessage
                          className="error"
                          name="ceo_name"
                          component="div"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="company_info col-md-12">
                    <div className="form-floating form-group col-md-12">
                      <textarea
                        rows={4}
                        className={`w-100 p-3 ${styles.textarea}`}
                        placeholder="A brief overview of your company’s business"
                        style={{ borderRadius: '12px' }}
                        value={text}
                        maxLength={100}
                        onChange={handleChangeText}
                      ></textarea>
                      <div className="d-flex justify-content-between">
                        <div className={`d-flex align-items-start`}>
                          Max 100 characters
                        </div>
                        <div className="d-flex align-items-end">
                          {charCount >= 0
                            ? `${charCount} characters remaining`
                            : 'Maximum characters reached'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card.Body>
            </Card>
            <ImageDropZone
              image={image}
              setImage={setImage}
              title="Change Company Logo"
              prevImg={companydata?.company_logo}
            />

            <div className="my-3 d-flex ">
              <button
                style={{ fontSize: '18px', width: 'fit-content' }}
                type="submit"
                className={styles.save_btn}
              >
                Save Changes
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  )
}
export default CompanyInfo
