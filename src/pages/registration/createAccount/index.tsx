import React, { useState } from 'react'
import { useRouter } from 'next/router'
import { Formik, Field, Form, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import styles from '../../../Onboarding/Common/Onboarding.module.scss'
import Leftvideo from '../../../Onboarding/Common/leftVideo'
import StepComponent from '../../../Onboarding/Common/StepComponent'
import Link from 'next/link'
import { createAccount } from '../../api/onboarding'
import { useRemoveBodyBorder } from '../../../Components/Common/Methods'
import { getUserType } from '../../api/onboarding'
import { CommonContext } from '../../../Components/Common/GlobalContext'
// import UserProfile from '../../../Components/Common/UserProfile'
const CreateAccountSchema = Yup.object().shape({
  fullName: Yup.string()
    .required('Enter your first name')
    .matches(
      /^[A-Za-z]+$/,
      'First name must contain only alphabetic characters',
    )
    .min(3, 'First name must be at least 3 characters')
    .max(50, 'First name must be less than 50 characters'),
  company: Yup.string().required('Company Name is required').matches(/^[A-Za-z]+$/, 'Company Name must contain only alphabetic characters',).min(3, 'Company Name must be at least 3 characters').max(50, 'Company Name must be less than 50 characters'),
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
const CreateAccount = () => {
  const router = useRouter()
  const [userType, setUserType] = useState<any>()
  const [userDetails, setUserDetails] = useState<any>()
  const [selectedOption, setSelectedOption] = useState<string | null>()

  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const userRole = getUserType('user')
      const user = userRole?.match(/\((.*?)\)/)?.[1]
      const userDetails: any = getUserType('userDetails')
      setUserType(user)
      setUserDetails(userDetails ? JSON.parse(userDetails) : '')
    } else {
      router.push({
        pathname: `/login`,
      })
    }
  }, [])
  React.useEffect(() => {
    setSelectedOption(userDetails?.company_type || 'Public')
  }, [userDetails])

  useRemoveBodyBorder()
  const handleOptionClick = (option: string) => {
    setSelectedOption(option)
  }
  const handleSubmit = (values: any) => {
    createAccount({
      full_name: values.fullName,
      company_name: values.company,
      company_type: selectedOption,
    }).then((res: any) => {
      if (res.data.success) {
        if (userType && userDetails) {
          const formUrl =
            '/onboarding/' +
            userType +
            '/revenue-growth-over-the-past-three-years'
          window.location.href = formUrl
        } else {
          router.push(
            {
              pathname: `/registration/allSet`,
              query: { userType: userType },
            },
            `/registration/allSet`,
          )
        }
      } else {
        alert(`Error: ${res?.data?.message}`)
      }
    })
  }

  const { userLoggedIn } = React.useContext(CommonContext)

  return (
    <div className={`${styles.act_gridsplit} act-createaccount`}>
      <Leftvideo />

      {/* Formik form */}
      <Formik
        enableReinitialize={true}
        initialValues={{
          fullName: userDetails?.first_name || '',
          company: userDetails?.name_of_the_company || '',
        }}
        validationSchema={CreateAccountSchema}
        onSubmit={handleSubmit}
      >
        <Form>
          <div className={`onboardContentbetween1 p-4 p-md-5`}>
            <div className={` onboardContentbetween `}>
              <div className="">
                {/* <div className="d-flex justify-content-end align-items-end">
                <UserProfile />
              </div> */}
                <StepComponent
                  heading={`${userLoggedIn ? 'Please confirm' : "Let's create"
                    } your account`}
                />
                {/* Full Name field */}
                <div className="form-floating form-group act-bgtransparent my-3 act-inpumax500">
                  <Field
                    type="text"
                    name="fullName"
                    className="form-control pl-0"
                    placeholder=" "
                  />
                  <label htmlFor="fullName" className="form-label fs-20">
                    Full Name
                  </label>
                  <ErrorMessage
                    name="fullName"
                    component="div"
                    className="error"
                  />
                </div>

                {/* Company field */}
                <div className="form-floating form-group act-bgtransparent my-3 act-inpumax500">
                  <Field
                    type="text"
                    name="company"
                    className="form-control pl-0"
                    placeholder=" "
                  />
                  <label htmlFor="company" className="form-label fs-20">
                    Name of Company
                  </label>
                  <ErrorMessage
                    name="company"
                    component="div"
                    className="error"
                  />
                </div>
              </div>
              <span
                className={`${styles.act_onboardtitle} fw-semibold d-block fs-32`}
              >
                Is your company
              </span>
              <div
                className={`${styles.act_radiogroup} act-custom-radio text-center flex-column col-md-4`}
              >
                {profileOptions.map((option) => (
                  <label
                    className={`${styles.act_selectionlabel} act-radiolabel ${selectedOption === option.value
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
            </div>
            {/* Footer content ${styles.act_stepsFooter} */}
            <div className={`mt-5 justify-content-end`}>
              <button
                type="submit"
                className={`${styles.act_stepNext} act-btn act-btn-primary fs-16 mt-0`}
              >
                Continue
              </button>
              <p className="fs-18 mt-4">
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
          </div>
        </Form>
      </Formik>
    </div>
  )
}

export default CreateAccount
