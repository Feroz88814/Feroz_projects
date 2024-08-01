import React, { useEffect, useState } from 'react'
import { Card } from 'react-bootstrap'
import * as Yup from 'yup'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import { CustomDropdown } from '../../customDropdown'
import styles from '../Myaccount.module.scss'
import ImageDropZone from '../../Common/imageDropZone'
import { showToast } from '../../Common/Methods'
import { updateMyprofile } from '../../../pages/api/companiesLite'
import { getUserdetails } from '../../../pages/api/companiesOnboarding'
import EditIcon from '../../../../public/images/svg/EditIcon.svg'
import Image from 'next/image'
import ScrollToFieldError from '../../Common/ScrollToFieldError'

const PersonalInfo = ({
  data,
  predata,
  // setLoading,
  // setReload,
  setActiveTab,
}: any) => {
  const [roles, setRoles] = useState<any>([])
  const [image, setImage] = useState<any>()

  const initialValues = {
    first_name: data?.firstname,
    last_name: data?.lastname,
    designation: data?.designation,
    //phone: data?.phone,
    phone: data?.phone?.startsWith('+')
      ? data?.phone
      : `+1${data?.phone ? data?.phone : ''}`,
    email: data?.email,
    pic: '',
  }
  const options = predata[0]?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({ value: el.items, label: el.items }),
  )
  const defaultValue = data?.designation
  useEffect(() => {
    const defaultSelected = options?.filter(
      (va: any) => va.value === defaultValue,
    )
    setRoles(defaultSelected)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const validationSchema = Yup.object({
    first_name: Yup.string()
      .required('Enter your first name')
      .matches(
        /^[A-Za-z\s]+$/,
        'First name must contain only alphabetic characters',
      )
      .min(3, 'First name must be at least 3 characters')
      .max(50, 'First name must be less than 50 characters'),

    last_name: Yup.string()
      .required('Enter your last name')
      .matches(
        /^[A-Za-z\s]+$/,
        'Last name must contain only alphabetic characters',
      )
      .min(3, 'Last name must be at least 3 characters')
      .max(50, 'Last name must be less than 50 characters'),
    designation: Yup.string().required('Select your role'),
    // phone: Yup.string()
    //   .required('Enter your phone number')
    //   .matches(
    //     /^(?:\+1)?\d{10}$/,
    //     'Phone number must be 10 digits long or start with +1 followed by 10 digits',
    //   ),
    phone: Yup.string()
      .required('Enter your phone number')
      .matches(
        /^(?:\+1)?\d{10}$/,
        'Phone number must be 10 digits long or start with +1 followed by 10 digits',
      )
      .test(
        'not-all-identical',
        'Phone number cannot have all identical digits',
        (value) => {
          if (value.startsWith('+1')) {
            const digits = value.slice(2).replace(/\D/g, '') // Remove non-digit characters after +1
            return !/^(\d)\1{9}$/.test(digits) // Check if all 10 digits after +1 are identical
          } else {
            const digits = value.replace(/\D/g, '') // Remove non-digit characters
            return !/^(\d)\1{9}$/.test(digits) // Check if all 10 digits are identical
          }
        },
      ),
  })

  const onSubmit = (formValues: any) => {
    // eslint-disable-next-line no-unused-vars
    const { pic, ...values } = formValues
    const reqBody = {
      ...values,
      designation: roles?.[0]?.value,
      ...(image !== undefined
        ? {
            user_profile: image,
          }
        : {}),
    }
    //setLoading(true)
    updateMyprofile(reqBody)
      .then((res: any) => {
        if (res?.data.success) {
          showToast('Profile updated successfully', 'success')
          getUserdetails()
          //setReload(true)
          setTimeout(() => {
            window.location.reload()
          }, 800)
        } else {
          showToast('Something went wrong, please try again later', 'error')
        }
      })
      .catch((err) => showToast(err.message))
    //.finally(() => setLoading(false))
  }
  const handlePhoneChange = (e: any, setFieldValue: any) => {
    let inputValue = e.target.value
    inputValue = inputValue.replace(/[^0-9+]/g, '')
    setFieldValue('phone', inputValue)
  }

  return (
    <div>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        {({ setFieldValue }) => (
          <Form>
            <ScrollToFieldError />
            <Card className="mt-4 p-4">
              <h3 className={styles.head}>Personal Information</h3>
              <Card.Body className="px-0">
                <div className="myaccount_form row">
                  <div className="form-floating form-group col-md-6">
                    <Field
                      type="text"
                      className="form-control act-border-gray fs-20"
                      name="first_name"
                      id="first_name"
                      autocomplete="off"
                      placeholder=" "
                    />
                    <label htmlFor="floatingInput" className="form-label fs-20">
                      First Name <span className="text-danger">* </span>
                    </label>
                    <ErrorMessage
                      className="error"
                      name="first_name"
                      component="div"
                    />
                  </div>
                  <div className="form-floating form-group col-md-6">
                    <Field
                      type="text"
                      className="form-control act-border-gray fs-20"
                      name="last_name"
                      id="last_name"
                      autocomplete="off"
                      placeholder=" "
                    />
                    <label htmlFor="floatingInput" className="form-label fs-20">
                      Last Name <span className="text-danger">* </span>
                    </label>
                    <ErrorMessage
                      className="error"
                      name="last_name"
                      component="div"
                    />
                  </div>
                  <div className={`form-group col-md-6`}>
                    <CustomDropdown
                      placeholder="Select Role"
                      className={`${styles.dropdownstyle}`}
                      values={roles}
                      onChange={(selected: any) => {
                        setFieldValue('designation', selected[0]?.value)
                        setRoles(selected)
                      }}
                      options={options}
                      labelShow
                      searchable={false}
                    />
                    <ErrorMessage
                      className="error"
                      name="designation"
                      component="div"
                    />
                  </div>
                  <div className="form-floating form-group col-md-6">
                    <Field
                      type="text"
                      className="form-control act-border-gray fs-20"
                      name="phone"
                      id="phone"
                      autoComplete="off"
                      placeholder=" "
                      onChange={(e: any) => handlePhoneChange(e, setFieldValue)}
                    />
                    <label htmlFor="floatingInput" className="form-label fs-20">
                      Phone Number <span className="text-danger">* </span>
                    </label>
                    <ErrorMessage
                      className="error"
                      name="phone"
                      component="div"
                    />
                  </div>
                  <div className="d-flex">
                    <div className="form-floating form-group col-md-6">
                      <div className="static-text">Email</div>
                      <p className="fs-20 fw-medium txt-primary">
                        {data?.email}
                        <span className="m-2">
                          <Image
                            src={EditIcon}
                            alt=""
                            className={styles.edit}
                            onClick={() => setActiveTab(2)}
                          />
                        </span>
                      </p>
                    </div>
                    {/* <Image src={EditIcon} alt="" className={styles.edit} /> */}
                  </div>
                </div>
              </Card.Body>
            </Card>
            <ImageDropZone
              image={image}
              setImage={setImage}
              prevImg={data?.user_profile}
              setFieldValue={setFieldValue}
            />
            <div className="my-3 d-lg-flex justify-content-center">
              <button
                //disabled={!dirty}
                style={{ fontSize: '18px', width: 'fit-content' }}
                type="submit"
                className={styles.save_btn}
              >
                Save Changes
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  )
}
export default PersonalInfo
