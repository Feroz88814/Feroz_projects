import React from 'react'
import styles from '../../../../../Companydashboard/dashboard/dashboard.module.scss'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import { salaryDetail } from '../../../../../pages/api/companiesLite';

function SalaryPage() {
  const handleSubmit = async (values: any, { setSubmitting }: any) => {
    try {

      const response = await salaryDetail({
        shortlisted_id: '66163ed7630d5539cd21666d',
        annual_base_salary: values.annual_base_salary,
        annual_cash_bonus: values.annual_cash_bonus,
        annual_stock_grant_value: values.annual_stock_grant_value,
        stock_option_units: values.stock_option_units
      });
      console.log(response.data); // Log the response if needed
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setSubmitting(false); // Set submitting to false regardless of success or failure
    }
  };
  return (
    <Formik
      initialValues={{
        annual_base_salary: '',
        annual_cash_bonus: '',
        annual_stock_grant_value: '',
        stock_option_units: ''
      }}
      onSubmit={handleSubmit}
    >
      <Form>
        <div className={`${styles['field-container-csuit']} d-flex justify-content-center align-items-center`}>
          <div className={`${styles['field-label-suit']} form-floating me-4`}>
            <label htmlFor="annual_base_salary" className="form-label">
              Annual Base Salary
            </label>
            <Field
              type="number"
              className="form-control"
              name="annual_base_salary"
              id="annual_base_salary"
              autoComplete="off"
              placeholder=" "
            />
            <ErrorMessage className="error" name="annual_base_salary" component="div" />
          </div>

          <div className={`${styles['field-label-suit']} form-floating`}>
            <label htmlFor="annual_cash_bonus" className="form-label">
              Annual Cash Bonus
            </label>
            <Field
              type="number"
              className="form-control"
              name="annual_cash_bonus"
              id="annual_cash_bonus"
              autoComplete="off"
              placeholder=" "
            />
            <ErrorMessage className="error" name="annual_cash_bonus" component="div" />
          </div>
        </div>

        <div className={`${styles['field-container-csuit']} d-flex justify-content-center align-items-center`}>
          <div className={`${styles['field-label-suit']} form-floating me-4`}>
            <label htmlFor="annual_stock_grant_value" className="form-label">
              Annual Stock Grant Value
            </label>
            <Field
              type="number"
              className="form-control"
              name="annual_stock_grant_value"
              id="annual_stock_grant_value"
              autoComplete="off"
              placeholder=" "
            />
            <ErrorMessage className="error" name="annual_stock_grant_value" component="div" />
          </div>

          <div className={`${styles['field-label-suit']} form-floating`}>
            <label htmlFor="stock_option_units" className="form-label">
              Stock Option Units
            </label>
            <Field
              type="number"
              className="form-control"
              name="stock_option_units"
              id="stock_option_units"
              autoComplete="off"
              placeholder=" "
            />
            <ErrorMessage className="error" name="stock_option_units" component="div" />
          </div>
        </div>
      </Form>

    </Formik>
  )
}

export default SalaryPage
