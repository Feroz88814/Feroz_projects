import React, { useState } from 'react'
import { useRouter } from 'next/router'
import { Formik, Field, Form, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import styles from '../../../Onboarding/Common/Onboarding.module.scss'
import Leftvideo from '../../../Onboarding/Common/leftVideo'
import StepComponent from '../../../Onboarding/Common/StepComponent'
import Link from 'next/link'
import { createAccount } from '../../../pages/api/onboarding'
import Styles1 from '../../../Components/MyAccount/Myaccount.module.scss'
import {
  showToast,
  useRemoveBodyBorder,
} from '../../../Components/Common/Methods'
import { getUserType } from '../../../pages/api/onboarding'
import { CommonContext } from '../../../Components/Common/GlobalContext'
import { CustomDropdown } from '../../../Components/customDropdown'
// import UserProfile from '../../../Components/Common/UserProfile'
// const CreateAccountSchema = Yup.object().shape({
//   fullName: Yup.string()
//     .required('Enter your Full Name')
//     .matches(
//       /^[A-Za-z\s]+$/,
//       'Full name must contain only alphabetic characters',
//     )
//     .min(3, 'Full Name must be at least 3 characters')
//     .max(50, 'Full Name must be less than 50 characters'),
//   company: Yup.string()
//     .required('Company Name is required')
//     .min(4, 'Company Name must be at least 4 characters'),
// })

interface Step1Props {
  savedData?: any
  curCompany?: any
  data?: any
  handleChangeQut?: (payload: any) => void
  setIsVideoSmall: (val: boolean) => void
}

const Step1: React.FC<Step1Props> = ({
  savedData,
  curCompany,
  data,
  setIsVideoSmall,
}) => {
  const router = useRouter()
  const [userType, setUserType] = useState<any>()
  const [userDetails, setUserDetails] = useState<any>()
  const [selectedOption, setSelectedOption] = useState<string | null>()
  const [role, setRole] = React.useState<any>()
  const options = data?.options?.roles || []

  /** 🔹 Build defaultValues once */
  const defaultValues =
    curCompany?.role === 'CEO'
      ? [{ label: 'CEO', value: 'CEO' }]
      : options?.filter((va: any) => va.value === curCompany?.role)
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
    if (defaultValues?.length) {
      setRole(defaultValues)
    }
  }, [curCompany?.role])

  useRemoveBodyBorder()
  const handleOptionClick = (option: string) => {
    setSelectedOption(option)
  }

  React.useEffect(() => {
    setIsVideoSmall(false)
  }, [setIsVideoSmall])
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
        showToast(`Error: ${res?.data?.message}`)
      }
    })
  }

  const { userLoggedIn } = React.useContext(CommonContext)
  console.log('--roles--', data?.options?.roles)
  //    const defaultValues = data?.options?.roles.filter(
  //     (va: any) => va.value === alldata[data?.postID]?.answer,
  //   )

  return (
    <Formik
      enableReinitialize={true}
      initialValues={{
        fullName: savedData?.first_name,
        lastname: savedData?.last_name,
        phone: savedData?.mobile?.startsWith('+')
          ? savedData?.mobile
          : `+1${savedData?.mobile ? savedData?.mobile : ''}`,
        location: curCompany?.location,
        teamsize: curCompany?.team_size,
        dirteamsize: curCompany?.direct_team_size,
        organization: curCompany?.company_name,
      }}
      //   validationSchema={CreateAccountSchema}
      onSubmit={handleSubmit}
    >
      <Form>
        <div>
          <div className={` onboardContentbetween `}>
            <div className="">
              <StepComponent
                heading={userLoggedIn ? 'My Details' : 'Get to know me'}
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
                  My Name
                </label>
                <ErrorMessage
                  name="fullName"
                  component="div"
                  className="error"
                />
              </div>
              <div className="form-floating form-group act-bgtransparent my-3 act-inpumax500">
                <CustomDropdown
                  placeholder="My role is"
                  values={role}
                  onChange={(selected: any) => {
                    selected.length > 0 && setRole(selected)
                  }}
                  options={options}
                />
              </div>
              {/* Company field */}
              <div className="form-floating form-group act-bgtransparent my-3 act-inpumax500">
                <Field
                  type="text"
                  name="organization"
                  className="form-control pl-0"
                  placeholder=" "
                />
                <label htmlFor="organization" className="form-label fs-20">
                  My Organisation
                </label>
                <ErrorMessage
                  name="organization"
                  component="div"
                  className="error"
                />
              </div>
            </div>
          </div>
        </div>
      </Form>
    </Formik>
  )
}

export default Step1
