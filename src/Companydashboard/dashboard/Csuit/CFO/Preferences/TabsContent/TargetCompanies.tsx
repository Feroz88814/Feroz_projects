import React from 'react'
import styles from '../ModalContent/modal.module.scss'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import MultiSelect from '../../../../../../Companydashboard/customDropdown/MultiSelect'
import { companyUpdateSearch } from '../../../../../../pages/api/companiesLite'

function TargetCompanies({ userData, data }: any) {
  const options = data.flatMap((option: any) => {
    const dropdown = option.onboardingOption[0]?.onboading_dropdown
    if (dropdown) {
      return dropdown.map((el: any) => ({
        value: el.items,
        label: el.items,
      }))
    }
    return []
  })
  const [selectedValues, setSelectedvalues] = React.useState<string[]>([])

  // Initial values based on userData
  const initialValues = {
    ticket_symbol: userData.min_revenue ? userData.min_revenue.toString() : '',
    company_name: userData.max_revenue ? userData.max_revenue.toString() : '',
  }
  React.useEffect(() => {
    setSelectedvalues(userData.candidate_role ? [userData.candidate_role] : [])
  }, [userData])

  const handleSubmit = async (values: any) => {
    const reqPayload: any = {
      search_id: userData._id,
      target_industry: selectedValues[0],
      min_revenue: values.ticket_symbol,
      max_revenue: values.company_name,
    }
    try {
      await companyUpdateSearch(reqPayload)
      // const updatedUserData = await getConnectData(userData._id);
      // console.log(updatedUserData)
    } catch (error) {
      console.error('Error updating search:', error)
    }
  }

  return (
    <div>
      <Formik initialValues={initialValues} onSubmit={handleSubmit}>
        <Form>
          <div className={`${styles.targetCompanies}`}>
            <div className="m-3">
              <h4 className="fs-20 fw-semibold mt-5">Target Industry Sector</h4>
              <MultiSelect
                options={options}
                setSelectedvalues={setSelectedvalues}
                selectedvalues={selectedValues}
                placeholder="I am looking for"
              />
            </div>

            <h4 className="m-3 mt-4 fs-20 fw-semibold">
              Target Companies: Annual Revenue Range
            </h4>
            <div className="row mx-2">
              <div className="form-floating col-md-6">
                <Field
                  type="ticket_symbol"
                  className="form-control"
                  name="ticket_symbol"
                  id="ticket_symbol"
                  autoComplete="off"
                  placeholder=" "
                />
                <label htmlFor="ticket_symbol" className="form-label">
                  Min (in millions of dollars)
                </label>
                <ErrorMessage
                  className="error"
                  name="ticket_symbol"
                  component="div"
                />
              </div>

              <div className="form-floating col-md-6 mt-3 mt-md-0">
                <Field
                  type="company_name"
                  className="form-control"
                  name="company_name"
                  id="company_name"
                  autoComplete="off"
                  placeholder=" "
                />
                <label htmlFor="company_name" className="form-label">
                  Max (in millions of dollars)
                </label>
                <ErrorMessage
                  className="error"
                  name="company_name"
                  component="div"
                />
              </div>
            </div>
          </div>
          <div className="d-flex justify-content-end p-4 gap-4">
            <button className="act-btn act-border-pri-info px-5">Cancel</button>
            <button type="submit" className="act-btn act-btn-primary py-2">
              Save Changes
            </button>
          </div>
        </Form>
      </Formik>
    </div>
  )
}

export default TargetCompanies
