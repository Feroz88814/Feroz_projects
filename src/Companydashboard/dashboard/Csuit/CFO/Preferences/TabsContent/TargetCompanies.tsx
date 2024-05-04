import React, { useState } from 'react';
import styles from '../ModalContent/modal.module.scss';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import MultiSelect from '../../../../../../Companydashboard/customDropdown/MultiSelect';
import { companyUpdateSearch } from '../../../../../../pages/api/companiesLite';

function TargetCompanies({ userData, data }: any) {

  const options = data[1]?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({ value: el.items, label: el.items })
  );


  const [jobRoles, setJobRoles] = useState<any[]>([]);
  const initialValues = {
    ticket_symbol: userData.min_revenue ? userData.min_revenue.toString() : '',
    company_name: userData.max_revenue ? userData.max_revenue.toString() : '',
  }
  React.useEffect(() => {
    setJobRoles(userData.target_industry || []); 
  }, [userData]);

  let joinArray = jobRoles?.map((item) => item.value)

 
  const handleSubmit = async (values: any) => {
    const reqPayload: any = {
      search_id: userData._id,
      target_industry: joinArray,
      min_revenue: values.ticket_symbol,
      max_revenue: values.company_name,
    }
    try {
      await companyUpdateSearch(reqPayload)
      // const updatedUserData = await getConnectData(userData._id);

    } catch (error) {
      console.error('Error updating search:', error)
    }
  }

  const handleSelectChange = (selectedValues: any[]) => {
    console.log('qniidubw', selectedValues)
    setJobRoles(selectedValues)

  }
console.log(jobRoles,"jobRoleee")
  return (
    <div>
      <Formik initialValues={initialValues} onSubmit={handleSubmit}>
        <Form className={`${styles.btn_btm_align}`}>
          <div className={`${styles.targetCompanies} border-0`}>
            <div className="m-3 mt-4">
              <h4 className="fs-20 fw-semibold">Target Industry Sector</h4>
              <MultiSelect
                options={options}
                setSelectedvalues={handleSelectChange}
                selectedvalues={jobRoles}
              />
            </div>

            <h4 className="m-3 mt-4 fs-20 fw-semibold">
              Target Companies: Annual Revenue Range
            </h4>
            <div className="row mx-2">
              <div className={`${styles.fixed_label} form-floating col-md-6`}>
                <label htmlFor="ticket_symbol" className="form-label" >
                  Min (in millions of dollars)
                </label>
                <Field
                  type="ticket_symbol"
                  className="form-control"
                  name="ticket_symbol"
                  id="ticket_symbol"
                  autoComplete="off"
                  placeholder=" "
                />
                <span>$</span>
                <ErrorMessage
                  className="error"
                  name="ticket_symbol"
                  component="div"
                />
              </div>

              <div  className={`${styles.fixed_label} form-floating col-md-6 mt-3 mt-md-0`}>
                <label htmlFor="company_name" className="form-label">
                  Max (in millions of dollars)
                </label>
                <Field
                  type="company_name"
                  className="form-control"
                  name="company_name"
                  id="company_name"
                  autoComplete="off"
                  placeholder=" "
                />
                <span>$</span>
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
