// pages/onboarding/index.tsx
import React, { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useRouter } from 'next/router'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import Brandlogo from '../../../public/images/svg/mobile-logo.svg'
import * as Yup from 'yup'
import { ErrorMessage, Field, Form, Formik, useFormikContext } from 'formik'
import Link from 'next/link'
import { showToast, useRemoveBodyBorder } from '../../Components/Common/Methods'
import {
  createCompany,
  getCompaniesTempToken,
} from '../api/companiesOnboarding'
import DynamicCompanies from '../../Components/DynamicCompanies'
import WarningSign from '../../Components/Common/WarningSign'
const Leftvideo = dynamic(() => import('../../Onboarding/Common/leftVideo'), {
  ssr: false,
})

interface profileOption {
  id: any
  value: string
  label: string
}

const profileOptions: profileOption[] = [
  { id: 1, value: 'Public', label: 'Public' },
  { id: 2, value: 'Private', label: 'Private' },
]
const WebsiteLabel: React.FC = () => {
  const { errors, touched } = useFormikContext<any>()

  const showFormatHint =
    touched.website_url && errors.website_url === 'Invalid URL format'

  return (
    <label htmlFor="website_url" className="form-label fs-20">
      Company Website *
      {showFormatHint && (
        <span className="text-muted">(valid format: https://example.com)</span>
      )}
    </label>
  )
}
const PrifileIndexPage: React.FC = () => {
  const router = useRouter()
  const daat: any = router?.query?.data
  const type: any = router?.query?.type
  const selected = daat?.length > 0 ? JSON.parse(daat) : ''
  const [selectedOption, setSelectedOption] = useState<any | null>(
    type || 'Public',
  )
  const [companyName, setCompanyName] = useState<any>([])
  useRemoveBodyBorder()
  useEffect(() => {
    getCompaniesTempToken().catch((error) => showToast('Error:' + error))
    setCompanyName(
      selected?.company_name
        ? [
            {
              label: selected?.company_name,
              value: selected?.company_name,
            },
          ]
        : [],
    )
  }, [])

  const handleOptionClick = (option: string) => {
    setSelectedOption(option)
  }

  const handleChange = (values: any) => {
    const reqBody: any =
      selectedOption === 'Public'
        ? {
            company_type: selectedOption,
            ticket_symbol: values?.ticket_symbol,
          }
        : {
            company_type: selectedOption,
            company_name: values?.company_name,
            website_url: values?.website_url,
          }
    createCompany(reqBody)
      .then((res: any) => {
        if (res.data.success) {
          //router.push(`/buildprofile/${selectedOption}`)
          router.push(
            {
              pathname: `/buildprofile/${selectedOption}`,
              query: { data: JSON.stringify(reqBody) },
            },
            `/buildprofile/${selectedOption}`,
          )
        } else {
          showToast(res.data.message)
        }
      })
      .catch((err) => showToast(err.message))
  }

  return (
    <div className={styles.act_gridsplit}>
      <Leftvideo />
      <div className={`${styles.act_onboardContent}  position-relative`}>
        <div className={styles.act_mobileLogo}>
          <Link href="/">
            <Image src={Brandlogo} alt="brand logo" />
          </Link>
        </div>
        <h1
          className={`${styles.act_onboardheading} fs-26 fw-semibold act-textgradient--slide d-inline-block`}
        >
          Let’s get started
        </h1>
        <span
          className={`${styles.act_onboardtitle} fw-semibold d-block fs-32`}
        >
          Is your company:
        </span>

        <Formik
          initialValues={{
            ticket_symbol: selected?.ticket_symbol || '',
            company_name: selected?.company_name || '',
            website_url: selected?.website_url || '',
          }}
          validationSchema={() => {
            if (selectedOption === 'Public') {
              return Yup.object().shape({
                ticket_symbol: Yup.string().required(
                  'Ticker Symbol is required',
                ),
              })
            } else if (selectedOption === 'Private') {
              return Yup.object().shape({
                company_name: Yup.string().required('Company Name is required'),
                //   website_url: Yup.string()
                //     .url('Invalid URL format')
                //     .required('Company Website is required'),
                website_url: Yup.string()
                  .matches(
                    /^((ftp|http|https):\/\/)?(www.)?(?!.*(ftp|http|https|www.))[a-zA-Z0-9_-]+(\.[a-zA-Z]+)+((\/)[\w#]+)*(\/\w+\?[a-zA-Z0-9_]+=\w+(&[a-zA-Z0-9_]+=\w+)*)?$/gm,
                    'Invalid URL format',
                  )
                  .required('Company Website is required'),
              })
            }

            return Yup.object().shape({}) // Default empty schema if none of the conditions match
            selectedOption === 'Private'
          }}
          onSubmit={(values, { setSubmitting }) => {
            // Add your form submission logic here
            //console.log(values)
            setSubmitting(false)
            handleChange(values) // Proceed to the next step
          }}
        >
          {({ setFieldValue }) => (
            <Form>
              <div className={`${styles.act_stepscontainer} `}>
                <div
                  className={`${styles.act_radiogroup1}  act-custom-radio text-center col-md-4`}
                >
                  {profileOptions.map((option) => (
                    <label
                      className={`${styles.act_selectionlabel} act-radiolabel ${
                        selectedOption === option.value
                          ? 'act-selectionlabel-checked'
                          : ''
                      } px-5`}
                      key={option.value}
                    >
                      <input
                        type="radio"
                        name="onboardingOption"
                        id={option.id}
                        value={option.value}
                        defaultChecked={selectedOption === option.value}
                        checked={selectedOption === option.value}
                        onChange={() => handleOptionClick(option.value)}
                      />
                      {option.label}
                    </label>
                  ))}
                </div>
                <div style={{ maxWidth: '530px' }}>
                  {selectedOption === 'Public' && (
                    <div className="form-floating form-group act-bgtransparent my-3">
                      <Field
                        type="ticket_symbol"
                        className="form-control fs-20"
                        name="ticket_symbol"
                        id="ticket_symbol"
                        autoComplete="off"
                        placeholder=" "
                        maxLength={4}
                      />
                      <label
                        htmlFor="ticket_symbol"
                        className="form-label fs-20"
                      >
                        Ticker Symbol*
                      </label>
                      <ErrorMessage
                        className="error"
                        name="ticket_symbol"
                        component="div"
                      />
                    </div>
                  )}

                  <div>
                    {selectedOption === 'Private' && (
                      <div className="my-3">
                        <DynamicCompanies
                          values={companyName}
                          setValues={setCompanyName}
                          onChange={(selected: any) => {
                            if (selected[0]?.value) {
                              setCompanyName(selected)
                              setFieldValue('company_name', selected[0]?.value)
                            } else {
                              setCompanyName('')
                              setFieldValue('company_name', '')
                            }
                          }}
                        />
                        {/* <Field
                        type="company_name"
                        className="form-control fs-20"
                        name="company_name"
                        id="company_name"
                        autoComplete="off"
                        placeholder=" "
                      />
                      <label
                        htmlFor="company_name"
                        className="form-label fs-20"
                      >
                        Company Name *
                      </label> */}
                        <ErrorMessage
                          className="error"
                          name="company_name"
                          component="div"
                        />
                      </div>
                    )}
                  </div>
                  <div>
                    {selectedOption === 'Private' && (
                      <div className="form-floating form-group act-bgtransparent my-3 me-xl-12 pe-xl-12">
                        <Field
                          type="website_url"
                          className="form-control fs-20"
                          name="website_url"
                          id="website_url"
                          autoComplete="off"
                          placeholder=" "
                        />
                        <div className="position-absolute top-50 end-0 translate-middle-y">
                          <WarningSign message="e.g., https://example.com" placement='top'/>
                        </div>
                        {/* <label
                          htmlFor="website_url"
                          className="form-label fs-20"
                        >
                          Company Website *
                        </label> */}
                        <WebsiteLabel/>
                        <ErrorMessage
                          className="error"
                          name="website_url"
                          component="div"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className={`${styles.act_stepsFooter} `}>
                <button
                  type="submit"
                  className={`${styles.act_stepNext} act-btn act-btn-primary fs-16 mt-0`}
                  // onClick={handleChange}
                >
                  Continue
                </button>
                <p className={`${styles.act_usbased} fs-18`}>
                  Actualized is currently available exclusively to companies
                  based in the US
                </p>
                <p className="fs-18">
                  Not sure how Actualized works?{' '}
                  <Link
                    className="act-link act-link--pri text-capitalize"
                    href={'/contact'}
                  >
                    {' '}
                    Explore here
                  </Link>
                </p>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  )
}

export default PrifileIndexPage
