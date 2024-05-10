import React, { useState } from 'react'

import { ErrorMessage, Field, Form, Formik } from 'formik'
import { showToast, useRemoveBodyBorder } from '../../Components/Common/Methods'
import * as Yup from 'yup'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import Link from 'next/link'
import { createCompany } from '../../pages/api/companiesOnboarding'
import { CustomDropdown } from '../../Components/customDropdown'
import {
  createSearchCompanyData,
  searchCompanyData,
} from '../../pages/api/companiesLite'

const Commonpage = (props: any) => {
  const { data, handleSelectedvalues, customNextStep, alldata } = props
  useRemoveBodyBorder()

  const [companies, setCompanies] = useState<any[]>([])

  const [loading, setLoading] = useState(false)

  const [searchtext, setSearchtext] = useState('')

  const [companyName, setCompanyName] = useState<any>()

  const timer = React.useRef<any>(null)

  React.useEffect(() => {
    if (timer.current) {
      clearTimeout(timer.current)
    }
    if (searchtext?.trim()) {
      timer.current = setTimeout(() => {
        setLoading(true)
        const reqBody = {
          searchtext,
        }
        searchCompanyData(reqBody)
          .then((res) => {
            if (res.data.success) setCompanies(res.data.data.results)
            else showToast(res.data.message)
          })
          .catch((err) => showToast(err.message))
          .finally(() => setLoading(false))
      }, 1000)
    } else setCompanies([])
  }, [searchtext])

  const names = companies?.map((el) => ({ label: el.name, value: el.name }))

  const addCompany = () => {
    const newCompany = { label: searchtext, value: searchtext }
    setCompanyName([newCompany])
    const reqBody = {
      name: searchtext,
    }
    createSearchCompanyData(reqBody)
      .then((res) => showToast(res.data.message, 'success'))
      .catch((err) => showToast(err.message))
  }

  return (
    <div>
      <Formik
        initialValues={{
          company_name: alldata?.company_name || '',
          website_url: alldata?.website_url || '',
        }}
        validationSchema={() => {
          return Yup.object().shape({
            company_name: Yup.string().required('Company Name is required'),
            website_url: Yup.string()
              .url('Invalid URL format')
              .required('Company Website is required'),
          })
        }}
        onSubmit={(values, { setSubmitting }) => {
          // Add your form submission logic here
          handleSelectedvalues(values)
          createCompany(values)
            .then((res: any) => {
              if (res.data.success) {
                customNextStep(2)
              } else showToast(res.data.message)
            })
            .catch(() => showToast('Error while saving data'))
          setSubmitting(false)
          //handleChange(values) // Proceed to the next step
        }}
      >
        {({setFieldValue}) => (
          <Form className="contact_form mt-0 onboardbodyContent ">
            <div className={styles.act_stepsContent}>
              <h1
                className={`${styles.act_stepsContent_heading}  fw-semibold fs-32`}
              >
                {data?.onboardingOption[0]?.onboading_dropdown[0]?.items ||
                  'Loading...'}
              </h1>
              <div className="form-floating form-group act-bgtransparent my-3 me-xl-5 pe-xl-5">
                {/* <Field
                  type="text"
                  className="form-control fs-20"
                  name="company_name"
                  id="company_name"
                  autoComplete="off"
                  placeholder=" "
                />

                <label htmlFor="floatingInput" className="form-label fs-20">
                  Company Name
                </label> */}
                <div className="d-flex align-items-center gap-2">
                  <CustomDropdown
                    placeholder="Select Company"
                    values={companyName}
                    labelShow
                    loading={loading}
                    options={names}
                    noDataLabel="No Company Found? you can add it"
                    onChange={(selected: any) => {
                      setCompanyName(selected)
                      setFieldValue('company_name', selected[0]?.value)
                    }}
                    searchFn={(e: any) => setSearchtext(e.state.search)}
                  />
                  {searchtext?.length > 5 && companies?.length === 0 && (
                    <button
                      onClick={addCompany}
                      className="act-btn act-btn-primary fs-16 mt-0"
                    >
                      Add
                    </button>
                  )}
                </div>

                <ErrorMessage
                  className="error"
                  name="company_name"
                  component="div"
                />
              </div>

              <h1 className={` fw-semibold fs-32 mt-4`}>
                {data?.onboardingOption[0]?.onboading_dropdown[1]?.items ||
                  'Loading...'}
              </h1>
              <div className="form-floating form-group act-bgtransparent my-3 me-xl-5 pe-xl-5">
                <Field
                  type="text"
                  className="form-control fs-20"
                  name="website_url"
                  id="website_url"
                  autoComplete="off"
                  placeholder=" "
                />
                <label htmlFor="floatingInput" className="form-label fs-20">
                  Company Website
                </label>
                <ErrorMessage
                  className="error"
                  name="website_url"
                  component="div"
                />
              </div>
            </div>

            <div className={`${styles.act_stepsFooter} `}>
              <button
                type="submit"
                className={`${styles.act_stepNext} act-btn act-btn-primary fs-16 mt-0`}
              >
                Continue
              </button>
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
  )
}

export default Commonpage
