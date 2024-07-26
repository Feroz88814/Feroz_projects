import React, { useState } from 'react'
import styles from '../ModalContent/modal.module.scss'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import MultiSelect from '../../../../../../Companydashboard/customDropdown/MultiSelect'
import { companyUpdateSearch } from '../../../../../../pages/api/companiesLite'
import {
  removeUnderscore,
  showToast,
  useWindowSize,
} from '../../../../../../Components/Common/Methods'
import * as Yup from 'yup'

function TargetCompanies({ userData, data, handleClose, setLoading }: any) {
  const options = data[1]?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({
      value: el.items.replaceAll(',', '').replaceAll(' ', '_'),
      label: el.items,
    }),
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
        value: el,
      })) || []
    setJobRoles(initial)
  }, [userData])

  let joinArray = jobRoles?.map((item) => item.value)

  const handleSubmit = (values: any) => {
    const reqPayload: any = {
      search_id: userData._id,
      target_industry: joinArray,
      min_revenue: values.ticket_symbol * 1000000,
      max_revenue: values.company_name * 1000000,
    }
    setLoading(true)
    handleClose()
    companyUpdateSearch(reqPayload)
      .then((res: any) => {
        if (res.data.success) {
          const link = `/companieslite/matched/${res?.data?.data?.[0]?.candidate_type}/${res?.data?.data?.[0]?._id}`
          showToast('Preferences are updated', 'success')
          // setTimeout(() => {
          window.location.href = link
          // }, 500)
        } else showToast('Something went wrong')
      })
      .catch((err) => showToast(err.message))
    //.finally(() => setLoading(false))
  }

  const schema = Yup.object().shape({
    ticket_symbol: Yup.number()
      .required('Minimum value is required')
      .typeError('Minimum value must be a number')
      .moreThan(0, 'Minimum value must be a greater than 0'),

    company_name: Yup.number()
      .required('Maximum value is required')
      .typeError('Maximum value must be a number')
      .moreThan(0, 'Maximum value must be a greater than 0')
      .test(
        'is-greater',
        'Maximum value must be greater than minimum value',
        function (value) {
          const { ticket_symbol } = this.parent
          return value > ticket_symbol
        },
      ),
  })
  const { width } = useWindowSize()
  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold

  return (
    <div style={!isDesktop ? { height: '700px' } : {}}>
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
              <div
                className={`${styles.fixed_label} form-floating col-6 col-sm-6 col-md-6`}
              >
                <label htmlFor="ticket_symbol" className="form-label">
                  Min (in millions of $)
                </label>
                <div style={{ position: 'relative' }}>
                  <span
                    className=""
                    style={{
                      position: 'absolute',
                      top: '5px',
                      left: '0px',
                      fontSize: '16px',
                    }}
                  >
                    $
                  </span>
                  <Field
                    type="number"
                    className={`form-control`}
                    name="ticket_symbol"
                    id="ticket_symbol"
                    autoComplete="off"
                    placeholder=" "
                  />
                  <ErrorMessage
                    name="ticket_symbol"
                    className="error"
                    component="div"
                  />
                </div>
              </div>

              <div
                className={`${styles.fixed_label} form-floating col-6 col-sm-6 col-md-6 mt-md-0`}
              >
                <label htmlFor="company_name" className="form-label">
                  Max (in millions of $)
                </label>
                <div style={{ position: 'relative' }}>
                  <span
                    className=""
                    style={{
                      position: 'absolute',
                      top: '5px',
                      left: '0px',
                      fontSize: '16px',
                    }}
                  >
                    $
                  </span>
                  <Field
                    type="number"
                    className="form-control"
                    name="company_name"
                    id="company_name"
                    autoComplete="off"
                    placeholder=" "
                    style={{ padding: '0px 0px 0px 15px' }}
                  />
                  <ErrorMessage
                    name="company_name"
                    className="error"
                    component="div"
                  />
                </div>
              </div>
            </div>
          </div>
          <div
            className={`d-flex justify-content-end p-4 gap-2 ${styles.mobile_modal_scss}`}
          >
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
