import React, { useState } from 'react'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import { usersalaryDetails } from '../../../../../pages/api/companiesLite'
import styles from '../../../dashboard.module.scss'
import { showToast } from '../../../../../Components/Common/Methods'
import * as Yup from 'yup'
interface SalaryPageProps {
  handleNextStep: () => void
  shortlistedId: string | null // Ensure shortlistedId is defined in the prop types
  setSalaryDetails: any
  salaryDetails: any
}

const SalaryPage: React.FC<SalaryPageProps> = ({
  handleNextStep,
  shortlistedId,
  setSalaryDetails,
  salaryDetails,
}) => {
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (values: any, { setSubmitting }: any) => {
    try {
      setIsLoading(true) // Start loading
      setSalaryDetails(values)
      values.shortlisted_id = shortlistedId
      const response = await usersalaryDetails(values)
      if (response.data.status === true) {
        //showToast(response.data.message, 'success') // Show success message
        //setTimeout(() => {
        handleNextStep() // Move to next step after 2 seconds
        //}, 2000)
      } else {
        showToast(response.message) // Show error message
      }
    } catch (error) {
      showToast('An error occurred') // Show generic error message
    } finally {
      setIsLoading(false) // Stop loading
      setSubmitting(false) // Set submitting to false regardless of success or failure
    }
  }

  return (
    <Formik
      initialValues={{
        annual_base_salary: salaryDetails?.annual_base_salary || '',
        annual_cash_bonus: salaryDetails?.annual_cash_bonus || '',
        annual_stock_grant_value: salaryDetails?.annual_stock_grant_value || '',
        stock_option_units: salaryDetails?.stock_option_units || '',
      }}
      validationSchema={() => {
        return Yup.object().shape({
          annual_base_salary: Yup.string().required(
            'Annual Base Salary is required',
          ),
          annual_cash_bonus: Yup.string().required(
            'Annual Cash Bonus is required',
          ),
          annual_stock_grant_value: Yup.string().required(
            'Annual Stock Grant Value is required',
          ),
          stock_option_units: Yup.string().required(
            'Stock Option Units is required',
          ),
        })
      }}
      onSubmit={handleSubmit}
    >
      {({ isValid, dirty }) => (
        <Form>
          <div className=" mt-4">
            <div className="d-flex justify-content-between align-items-end p-3">
              <label htmlFor="annual_base_salary" className="form-label">
                Annual Base Salary
              </label>
              <div className="col-md-6 form-floating ">
                <div className={`${styles.act_dollarIcon}`}>$</div>
                <Field
                  type="number"
                  className={`form-control mx-3`}
                  name="annual_base_salary"
                  id="annual_base_salary"
                  autoComplete="off"
                  placeholder=" "
                />
                <ErrorMessage
                  className="error mx-3"
                  name="annual_base_salary"
                  component="div"
                />
              </div>
            </div>
            <div className="d-flex justify-content-between align-items-end p-3">
              <label htmlFor="annual_cash_bonus" className="form-label">
                Annual Cash Bonus
              </label>
              <div className="col-md-6 form-floating ">
                <div className={`${styles.act_dollarIcon}`}>$</div>
                <Field
                  type="number"
                  className={`form-control mx-3`}
                  name="annual_cash_bonus"
                  id="annual_cash_bonus"
                  autoComplete="off"
                  placeholder=" "
                />
                <ErrorMessage
                  className="error mx-3"
                  name="annual_cash_bonus"
                  component="div"
                />
              </div>
            </div>
            <div className="d-flex justify-content-between align-items-end p-3">
              <label htmlFor="annual_stock_grant_value" className="form-label">
                Annual Stock Grant Value
              </label>
              <div className="col-md-6 form-floating ">
                <div className={`${styles.act_dollarIcon}`}>$</div>
                <Field
                  type="number"
                  className={`form-control mx-3`}
                  name="annual_stock_grant_value"
                  id="annual_stock_grant_value"
                  autoComplete="off"
                  placeholder=" "
                />
                <ErrorMessage
                  className="error mx-3"
                  name="annual_stock_grant_value"
                  component="div"
                />
              </div>
            </div>
            <div className="d-flex justify-content-between align-items-end p-3">
              <label htmlFor="stock_option_units" className="form-label">
                Stock Option Units
              </label>
              <div className="col-md-6 form-floating ">
                <Field
                  type="number"
                  className={`form-control mx-3`}
                  name="stock_option_units"
                  id="stock_option_units"
                  autoComplete="off"
                  placeholder=" "
                />
                <ErrorMessage
                  className="error mx-3"
                  name="stock_option_units"
                  component="div"
                />
              </div>
            </div>
          </div>
          <div className={`d-flex justify-content-center mt-4`}>
            <button
              type="submit"
              className={`${styles.act_stepNext} act-btn act-btn-primary fs-16 mt-0`}
              disabled={(!dirty || !isValid || isLoading) && !salaryDetails} // Disable button when loading
            >
              {isLoading ? 'Loading...' : 'Save & Next'}
            </button>
          </div>
        </Form>
      )}
    </Formik>
  )
}

export default SalaryPage
