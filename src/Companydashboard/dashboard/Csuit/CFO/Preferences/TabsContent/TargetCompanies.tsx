import React, { useState } from 'react'
import styles from '../ModalContent/modal.module.scss'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import MultiSelect from '../../../../../../Companydashboard/customDropdown/MultiSelect'
import { companyUpdateSearch } from '../../../../../../pages/api/companiesLite'
import {
  removeUnderscore,
  showToast,
} from '../../../../../../Components/Common/Methods'
import { useRouter } from 'next/router'
import * as Yup from 'yup'

function TargetCompanies({ userData, data, handleClose, setLoading }: any) {
  const options = data[1]?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({ value: el.items, label: el.items }),
  )

  const [jobRoles, setJobRoles] = useState<any[]>([])
  const initialValues = {
    ticket_symbol: userData.min_revenue ? userData.min_revenue / 1000000 : '',
    company_name: userData.max_revenue ? userData.max_revenue / 1000000 : '',
  }

  React.useEffect(() => {
    const initial =
      userData?.target_industry?.map((el: any) => ({
        label: removeUnderscore(el),
        value: removeUnderscore(el),
      })) || []
    setJobRoles(initial)
  }, [userData])

  let joinArray = jobRoles?.map((item) => item.value)
  const router = useRouter()

  const handleSubmit = (values: any) => {
    const reqPayload: any = {
      search_id: userData._id,
      target_industry: joinArray,
      min_revenue: values.ticket_symbol * 1000000,
      max_revenue: values.company_name * 1000000,
    }
    setLoading(true)
    companyUpdateSearch(reqPayload)
      .then((res) => {
        if (res.data.success) {
          showToast(res.data.message, 'success')
          // handleClose()
          router.pathname.includes('matched')
            ? setTimeout(() => {
                router.reload()
              }, 400)
            : router.push('/companieslite/currentsearch')
        } else showToast('Something went wrong')
      })
      .catch((err) => showToast(err.message))
      .finally(() => setLoading(false))
  }

  const schema = Yup.object().shape({
    ticket_symbol: Yup.number().required('Minimum value is required')
    .typeError('Minimum value must be a number'),
    company_name: Yup.number()
      .required('Maximum value is required')
      .typeError('Maximum value must be a number')
      .test(
        'is-greater',
        'Maximum value must be greater than minimum value',
        function (value) {
          const { ticket_symbol } = this.parent
          return value > ticket_symbol
        },
      ),
  })

  return (
    <div>
      <Formik
        initialValues={initialValues}
        onSubmit={handleSubmit}
        validationSchema={schema}
      >
          <Form className={`${styles.btn_btm_align}`}>
            <div className={`${styles.targetCompanies} border-0`}>
              <div className="m-3 mt-4">
                <h4 className="fs-20 fw-semibold">Target Industry Sector</h4>
                <MultiSelect
                  options={options}
                  setSelectedvalues={setJobRoles}
                  selectedvalues={jobRoles}
                  placeholder="Select Industry Sector"
                />
              </div>

              <h4 className="m-3 mt-4 fs-20 fw-semibold">
                Target Companies: Annual Revenue Range
              </h4>
              <div className="row mx-2">
                <div className={`${styles.fixed_label} form-floating col-md-6`}>
                  <label htmlFor="ticket_symbol" className="form-label">
                    Min (in millions of dollars)
                  </label>
                  <Field
                    type="number"
                    className="form-control"
                    name="ticket_symbol"
                    id="ticket_symbol"
                    autoComplete="off"
                    placeholder=" "
                  />
                  <ErrorMessage name="ticket_symbol" className='error' component="div" />
                </div>

                <div
                  className={`${styles.fixed_label} form-floating col-md-6 mt-3 mt-md-0`}
                >
                  <label htmlFor="company_name" className="form-label">
                    Max (in millions of dollars)
                  </label>
                  <Field
                    type="number"
                    className="form-control"
                    name="company_name"
                    id="company_name"
                    autoComplete="off"
                    placeholder=" "
                  />
                  <ErrorMessage name="company_name" className='error' component="div" />
                  
                </div>
              </div>
            </div>
            <div className="d-flex justify-content-end p-4 gap-4">
              <button
                onClick={handleClose}
                className="act-btn act-border-pri-info px-5"
              >
                Cancel
              </button>
              <button
                disabled={jobRoles.length === 0}
                type="submit"
                className="act-btn act-btn-primary py-2"
              >
                Save Changes
              </button>
            </div>
          </Form>
      </Formik>
    </div>
  )
}

export default TargetCompanies
