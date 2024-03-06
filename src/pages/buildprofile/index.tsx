// pages/onboarding/index.tsx
import React, { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useRouter } from 'next/router'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import Brandlogo from '../../../public/images/svg/mobile-logo.svg'
import * as Yup from 'yup'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import Link from 'next/link'
import { getUserTempToken } from '../api/onboarding'
import { useRemoveBodyBorder } from '../../Components/Common/Methods'
import { createCompany } from '../api/companiesOnboarding'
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

const PrifileIndexPage: React.FC = () => {
  const [selectedOption, setSelectedOption] = useState<string | null>('Public')
  const router = useRouter()
  useRemoveBodyBorder()
  useEffect(() => {
    getUserTempToken().catch((error) => alert('Error:' + error))
  }, [])

  const handleOptionClick = (option: string) => {
    setSelectedOption(option)
  }

  const handleChange = (values: any) => {
    const reqBody =
      selectedOption === 'Public'
        ? {
            company_type: selectedOption,
            ticket_symbol: values?.ticket_symbol,
          }
        : {
            company_type: selectedOption,
            company_name: values?.company_name,
            company_website: values?.company_website,
          }
    createCompany(reqBody)
      .then((res: any) => {
        if (res.data.success) {
          router.push(`/buildprofile/${selectedOption}`)
        } else {
          alert('Problem while saving data')
        }
      })
      .catch((err: string) => alert('Error:' + err))
  }

  return (
    <div className={styles.act_gridsplit}>
      <Leftvideo />
      <div className={styles.act_onboardContent}>
        <div className={styles.act_mobileLogo}>
          <Image src={Brandlogo} alt="brand logo" />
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
            ticket_symbol: '',
            company_name: '',
            company_website: '',
          }}
          validationSchema={() => {
            if (selectedOption === 'Public') {
              return Yup.object().shape({
                ticket_symbol: Yup.string().required(
                  'Ticket Symbol is required',
                ),
              })
            } else if (selectedOption === 'Private') {
              return Yup.object().shape({
                company_name: Yup.string().required('Company Name is required'),
                company_website: Yup.string()
                  .url('Invalid URL format')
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
          <Form>
            <div
              className={`${styles.act_radiogroup} act-custom-radio text-center flex-column col-md-4`}
            >
              {profileOptions.map((option) => (
                <label
                  className={`${styles.act_selectionlabel} act-radiolabel ${
                    selectedOption === option.value
                      ? 'act-selectionlabel-checked'
                      : ''
                  }`}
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
            <div className="col-md-9">
              {selectedOption === 'Public' && (
                <div className="form-floating form-group act-bgtransparent my-3 me-xl-12 pe-xl-12">
                  <Field
                    type="ticket_symbol"
                    className="form-control fs-20"
                    name="ticket_symbol"
                    id="ticket_symbol"
                    autoComplete="off"
                    placeholder=" "
                  />
                  <label htmlFor="ticket_symbol" className="form-label fs-20">
                    Ticket Symbol *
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
                  <div className="form-floating form-group act-bgtransparent my-3 me-xl-12 pe-xl-12">
                    <Field
                      type="company_name"
                      className="form-control fs-20"
                      name="company_name"
                      id="company_name"
                      autoComplete="off"
                      placeholder=" "
                    />
                    <label htmlFor="company_name" className="form-label fs-20">
                      Company Name *
                    </label>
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
                      type="company_website"
                      className="form-control fs-20"
                      name="company_website"
                      id="company_website"
                      autoComplete="off"
                      placeholder=" "
                    />
                    <label
                      htmlFor="company_website"
                      className="form-label fs-20"
                    >
                      Company Website *
                    </label>
                    <ErrorMessage
                      className="error"
                      name="company_website"
                      component="div"
                    />
                  </div>
                )}
              </div>
            </div>
            <div className={`${styles.act_stepsFooter} justify-content-end`}>
              <button
                type="submit"
                className={`${styles.act_stepNext} act-btn act-btn-primary fs-16 mt-0`}
                // onClick={handleChange}
              >
                Continue
              </button>
              <p className="fs-18">
                Not sure how Actualized works?{' '}
                <Link
                  className="act-link act-link--pri text-capitalize"
                  href={'/'}
                >
                  {' '}
                  Explore here
                </Link>
              </p>
            </div>
          </Form>
        </Formik>
      </div>
    </div>
  )
}

export default PrifileIndexPage
