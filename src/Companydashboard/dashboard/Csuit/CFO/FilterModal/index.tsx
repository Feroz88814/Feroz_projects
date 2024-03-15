import { ErrorMessage, Field, Form, Formik } from 'formik'
import React, { FC } from 'react'
import { CustomDropdown } from '../../../../../Components/customDropdown'

interface FilterModalProps {
  isOpen: boolean
}
const FilterModal: FC<FilterModalProps> = ({ isOpen }) => {
  const [industry, setIndustry] = React.useState<any>()
  const modalStyle: React.CSSProperties = {
    position: 'absolute',
    zIndex: 1,
    backgroundColor: 'white',
    padding: '10px',
    borderRadius: '5px',
    boxShadow: '0px 4px 20px 0px rgba(0, 0, 0, 0.1)',
    top: '17%',
    left: '48%',
  }

  return (
    isOpen && (
      <div className="filter-contect col-md-4" style={modalStyle}>
        <div className="m-4">
          <label className="fw-semibold fs-20">Industry Sector</label>
          <CustomDropdown
            placeholder="Select Industry"
            values={industry}
            onChange={(selected: any) => {
              setIndustry(selected)
            }}
            options={''}
          />
          <label className="fw-semibold fs-20">Location</label>
          <CustomDropdown
            placeholder="Select Location"
            values={industry}
            onChange={(selected: any) => {
              setIndustry(selected)
            }}
            options={''}
          />
          <label className="fw-semibold fs-20">Total work experience</label>

          <Formik
            initialValues={{}}
            validationSchema={() => {}}
            onSubmit={(values, {}) => {
              console.log(values)
            }}
          >
            <Form>
              <div className={`form-floating`}>
                <Field
                  type="no_of_years"
                  className="form-control"
                  name="no_of_years"
                  id="no_of_years"
                  autoComplete="off"
                  placeholder=" "
                />
                <label htmlFor="no_of_years" className="form-label">
                  Enter number of years
                </label>
                <ErrorMessage
                  className="error"
                  name="no_of_years"
                  component="div"
                />
              </div>
            </Form>
          </Formik>
        </div>
      </div>
    )
  )
}

export default FilterModal
