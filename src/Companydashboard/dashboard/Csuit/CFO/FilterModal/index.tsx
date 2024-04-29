import { ErrorMessage, Field, Form, Formik } from 'formik'
import React, { FC, useEffect, useRef, useState } from 'react'
import { CustomDropdown } from '../../../../../Components/customDropdown'
import Datafetch from '../../../../../Onboarding/DataFetching'
import { searchCompanyLocationData } from '../../../../../pages/api/companiesLite'

interface FilterModalProps {
  isOpen: boolean
  onClose: () => void

  userData: any

}

const FilterModal: FC<FilterModalProps> = ({ isOpen, onClose, userData }) => {

  console.log(userData)
  const [location, setLocation] = useState<any>()

  const [selectedIndustry, setSelectedIndustry] = useState<any>();
  const [enteredYears, setEnteredYears] = useState<number>(0);
  const handleSubmit = () => {
    console.log("enteredYears", enteredYears)
  }
  useEffect(() => {

    searchCompanyLocationData().then((res: any) => {
      if (res?.data.success) {
        setLocation(res.data.data);
      } else {
        console.log("Failed to fetch company data");
      }
    });
  }, [])
  const modalRef = useRef<HTMLDivElement>(null)
  const { data } = Datafetch('c-level-leader')


  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        onClose()
      }
    }


    if (isOpen) {
      document.addEventListener('mousedown', handleOutsideClick)
    } else {
      document.removeEventListener('mousedown', handleOutsideClick)
    }

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
    }
  }, [isOpen, onClose])

  const modalStyle: React.CSSProperties = {
    position: 'absolute',
    zIndex: 1,
    backgroundColor: 'white',
    padding: '10px',
    borderRadius: '5px',
    boxShadow: '0px 4px 20px 0px rgba(0, 0, 0, 0.1)',
    top: '17%',
    left: '48%',
    display: isOpen ? 'block' : 'none', // Use CSS to hide/show modal
  }
  const options = data[1]?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({ value: el.items, label: el.items })
  );
  return (
    <div ref={modalRef} className="filter-contect col-md-4" style={modalStyle}>
      <div className="m-4">
        <label className="fw-semibold fs-20">Industry Sector</label>
        <CustomDropdown
          placeholder="Select Industry"
          values={selectedIndustry}
          onChange={(selected: any) => setSelectedIndustry(selected)}
          options={options}
        />
        <label className="fw-semibold fs-20">Location</label>
        <CustomDropdown
          placeholder="Select Location"
          values={location}
          onChange={(selected: any) => {
            setLocation(selected)
          }}
          options={location && location.map((location: any) => ({
            label: location.state,
            value: location.state
          }))}
        />
        <label className="fw-semibold fs-20">Total work experience</label>

        <Formik
          initialValues={{}}
          validationSchema={() => { }}
          onSubmit={() => handleSubmit()}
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
                onChange={(e: any) => setEnteredYears(parseInt(e.target.value))}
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
}

export default FilterModal
