import React from 'react'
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
import { isuserLoggedIn } from '../../../Components/Common/Methods'
const CreateAccountSchema = Yup.object().shape({
  fullName: Yup.string().required('Full Name is required'),
  company: Yup.string().required('Company Name is required'),
})

const CreateAccount = () => {
  const router = useRouter()
  const userType = router?.query?.userType
  console.log(userType, 'CreateAccount')
  useRemoveBodyBorder()

  React.useEffect(() => {
    //if (!userType) router.push('/onboarding')
  }, [userType, router])

  const handleSubmit = (values: any) => {
    const userType = getUserType('user')
    createAccount({
      full_name: values.fullName,
      company_name: values.company,
    }).then((res: any) => {
      if (res.data.success) {
        if (!isuserLoggedIn()) {
          router.push(
            {
              pathname: `/registration/allSet`,
              query: { userType: userType },
            },
            `/registration/allSet`,
          )
        } else {
          const formUrl =
            '/onboarding/' +
            userType +
            '/revenue-growth-over-the-past-three-years'

          window.location.href = formUrl
        }
      } else {
        alert(`Error: ${res?.data?.message}`)
      }
    })
  }

  return (
    <div className={`${styles.act_gridsplit} act-createaccount`}>
      <Leftvideo />
      {/* Formik form */}
      <Formik
        initialValues={{
          fullName: '',
          company: '',
        }}
        validationSchema={CreateAccountSchema}
        onSubmit={handleSubmit}
      >
        <Form>
          <div
            className={`${styles.act_onboardContent} onboardContentbetween h-100`}
          >
            <div className="act-createaccount__body pt-md-5">
              <StepComponent
                heading="Let's create your account"
                description="Share your name and the name of your company"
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
                  Company
                </label>
                <ErrorMessage
                  name="company"
                  component="div"
                  className="error"
                />
              </div>
            </div>

            {/* Footer content */}
            <div className={`${styles.act_stepsFooter} justify-content-end`}>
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
                  href={'/'}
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
