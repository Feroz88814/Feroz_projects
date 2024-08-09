import React, {
  BaseSyntheticEvent,
  useRef,
  useState,
  KeyboardEvent,
} from 'react'
import { Card } from 'react-bootstrap'
import * as Yup from 'yup'
import { ErrorMessage, Field, Form, Formik, FieldArray } from 'formik'
import styles from '../Myaccount.module.scss'
import { CustomDropdown } from '../../customDropdown'
import {
  addTeamMember,
  changeCompanyPassword,
  deleteTeamMember,
} from '../../../pages/api/companyMyAccount'
import { useRouter } from 'next/router'
import { showToast } from '../../Common/Methods'
import EyeClose from '../../../../public/images/eyeclose.svg'
import EyeOpen from '../../../../public/images/eyeopen.svg'
import Image from 'next/image'
import EditIcon from '../../../../public/images/svg/EditIcon.svg'
import { updateMyprofile } from '../../../pages/api/companiesLite'
import { otpVerify } from '../../../pages/api/companiesOnboarding'
import CustomModal from '../../Common/modal'
import Decline from '../../DashboardLayout/Jobs/modalPopups/Decline'

const SecurityInfo = ({ data, predata }: any) => {
  const [showPassword, setShowPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isEditingEmail, setIsEditingEmail] = useState(false)
  const [email, setEmail] = useState(data?.email || '')
  const [showOtpInput, setShowOtpInput] = useState(false) // State for OTP input visibility
  const [arrayValue, setArrayValue] = useState<(string | number)[]>([
    '',
    '',
    '',
    '',
    '',
    '',
  ])
  const [showError, setshowError] = useState(false)
  const togglePasswordVisibility = () => setShowPassword(!showPassword)
  const toggleNewPasswordVisibility = () => setShowNewPassword(!showNewPassword)
  const toggleConfirmPasswordVisibility = () =>
    setShowConfirmPassword(!showConfirmPassword)

  const router = useRouter()
  const initialPasswordValues = {
    oldPass: '',
    newPass: '',
    retypePass: '',
  }
  const initialValues = {
    teamMember: [
      {
        name: data?.team_data?.[0]?.first_name || '',
        designation: data?.team_data?.[0]?.designation || '',
        email: data?.team_data?.[0]?.email || '',
      },
    ],
  }
  const options = [
    { value: 'CEO Office', label: 'CEO Office' },
    { value: 'CRHO Office', label: 'CRHO Office' },
  ]
  const passwordSchema = Yup.object().shape({
    oldPass: Yup.string()
      .required('Enter current password')
      .matches(
        /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        'Password must contain at least 8 characters, one letter, one number, and one special character',
      ),
    newPass: Yup.string()
      .required('Enter new password')
      // .test('passwords-match', 'New password must not match old password', function (value) {
      //   const oldPassword = this.parent.oldPass
      //   return oldPassword && value !== oldPassword
      // })
      .matches(
        /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        'Password must contain at least 8 characters, one letter, one number, and one special character',
      ),
    retypePass: Yup.string()
      .required('Re-enter your password')
      .oneOf([Yup.ref('newPass'), ''], 'Passwords must match'),
  })
  console.log(predata)
  const addTeamSchema = Yup.object({
    teamMember: Yup.array().of(
      Yup.object({
        name: Yup.string()
          .required('Enter your name')
          .matches(
            /^[A-Za-z]+$/,
            'Name must contain only alphabetic characters',
          )
          .min(3, 'Name must be at least 3 characters')
          .max(50, 'Name must be less than 50 characters'),
        designation: Yup.string().required('Designation is required'),
        email: Yup.string()
          .matches(
            /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}$/,
            'Invalid email address',
          )
          .required('Enter your email address'),
      }),
    ),
  })

  const [roles, setRoles] = useState(
    options.filter((va) => va.value === data?.team_data?.[0]?.designation) ||
      '',
  )
  const handleChangePassword = (data: any) => {
    const pwdData = {
      current_password: data.oldPass,
      new_password: data.newPass,
      confirm_password: data.retypePass,
    }
    changeCompanyPassword(pwdData)
      .then((res) => {
        if (res.data.success) {
          showToast(res.data.message, 'success')
          localStorage.clear()
          router.push('/companies/login')
        } else showToast(res.data.message, 'error')
      })
      .catch((err) => showToast(err.message))
  }

  //Delete functionality Commanded by karan 0n 03/07/2024
  // const handleDeleteAccount = () => {
  //   deleteMyaccount(data?.company_id).then((res) => {
  //     if (res?.data.success) {
  //       showToast('Account deleted successfully', 'success')
  //     } else {
  //       showToast('Something went wrong, please try again later', 'error')
  //     }
  //   })
  // }

  const inputRefs = useRef<(HTMLInputElement | null)[]>([])
  const onChange = (e: BaseSyntheticEvent, index: number) => {
    const input = e.target.value

    if (!isNaN(input)) {
      setArrayValue((preValue: (string | number)[]) => {
        const newArray = [...preValue]
        newArray[index] = input
        return newArray
      })
      if (input !== '' && index < arrayValue.length - 1) {
        inputRefs.current[index + 1]?.focus()
      }
    }
  }
  const onPaste = (e: React.ClipboardEvent, index: number) => {
    e.preventDefault()
    const paste = e.clipboardData.getData('text/plain').split('')
    if (paste.every((item) => !isNaN(Number(item)))) {
      let newInputValue = [...arrayValue]
      for (let i = 0; i < paste.length; i++) {
        if (index + i < arrayValue.length) {
          newInputValue[index + i] = paste[i]
        }
      }
      setArrayValue(newInputValue)
    }
  }

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    const keyCode = parseInt(e.key)
    if (
      e.key !== 'Backspace' &&
      e.key !== 'Delete' &&
      e.key !== 'Tab' &&
      !(e.metaKey && e.key === 'v') &&
      !(keyCode >= 0 && keyCode <= 9)
    ) {
      e.preventDefault()
      arrayValue.join('').length === 6
        ? setshowError(false)
        : setshowError(true)
    }
  }

  const onKeyUp = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' || e.key === 'Delete') {
      setArrayValue((prevValue: (string | number)[]) => {
        const newArray = [...prevValue]
        newArray[index] = ''
        return newArray
      })
      if (index > 0) {
        inputRefs.current[index - 1]?.focus()
      }
    }
  }
  const [validEmail, setvalidEmail] = useState<any>()
  const [token, setToken] = useState<any>()
  const handleSaveEmail = () => {
    const reqBody = {
      owner_email: email,
    }
    updateMyprofile(reqBody).then((res: any) => {
      if (res?.data.success) {
        setShowOtpInput(true) // Show OTP input on save button click
        setIsEditingEmail(false)
        setToken(res.data?.token)
        showToast(res?.data?.message, 'success')
      } else {
        showToast(res?.data?.message, 'error')
      }
    })
  }
  const handleCancelEmail = () => {
    setEmail(data?.email)
    setvalidEmail('')
    setIsEditingEmail(false)
  }
  console.log(showError)
  const [touch, setTouch] = useState(false)
  const handleChangeemail = (value: any) => {
    setEmail(value)
    setTouch(true)
    const checkValid =
      value && value?.match(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}$/)
    if (checkValid !== null && value.length > 0) {
      setvalidEmail('')
    } else {
      setvalidEmail('InvalidEmail')
    }
  }
  const handleVerifyOtp = () => {
    const otpValues = arrayValue
    otpVerify({ token: token, otp: otpValues.join('') }).then((res: any) => {
      if (res?.data?.success) {
        showToast('Your email has been successfully changed', 'success')
        setshowError(false)
        setvalidEmail('')
        setIsEditingEmail(false)
        setShowOtpInput(false)
        setTimeout(() => {
          window.location.reload()
        }, 1000)
      } else {
        showToast(res?.data?.message, 'error')
        setshowError(true)
      }
    })
  }
  const handleAddMember = (values: any) => {
    const reqbody = values?.teamMember?.[0]
    addTeamMember(reqbody).then((res: any) => {
      if (res?.data.success) {
        showToast(res?.data?.message, 'success')
        setTimeout(() => {
          window.location.reload()
        }, 1000)
      } else {
        showToast(res?.data?.message, 'error')
      }
    })
  }
  const handleDeleteTeammember = () => {
    const id = data?.team_data?.[0]?._id
    setShowmodal(false)
    deleteTeamMember(id).then((res: any) => {
      if (res?.data.success) {
        setTimeout(() => {
          window.location.reload()
        }, 1000)
        showToast(res?.data?.message, 'success')
      } else {
        showToast(res?.data?.message, 'error')
      }
    })
  }
  const [showModal, setShowmodal] = useState<boolean>(false)
  return (
    <div>
      <Card className="mt-4 p-4 pb-3">
        <h4 className={styles.head}>Security</h4>
        <Card.Body className="px-0">
          <div className={`${styles.security_tab} row`}>
            <div className="form-floating form-group col-md-5">
              <div className="static-text">Email Id</div>
              {isEditingEmail ? (
                <>
                  <div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => handleChangeemail(e.target.value)}
                      className="form-control fs-18"
                    />
                    {validEmail && <p className="error my-2">{validEmail}</p>}
                    <div className="d-flex gap-2 mt-3">
                      <button
                        className="act-btn act-btn-primary mt-2 sm"
                        onClick={handleSaveEmail}
                        disabled={!touch || validEmail}
                      >
                        Save
                      </button>
                      <button
                        className="act-btn mt-2 act-border act-border-gray"
                        onClick={handleCancelEmail}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <p className="fs-18 fw-semibold">
                  {email}
                  <span className="m-2">
                    {' '}
                    <Image
                      src={EditIcon}
                      alt=""
                      onClick={() => {
                        setIsEditingEmail(true)
                        setShowOtpInput(false)
                      }}
                      className={styles.edit}
                    />
                  </span>
                </p>
              )}
              {showOtpInput && ( // OTP input visibility logic
                <div className="act-otp-inputgroup my-2">
                  {arrayValue.map((value: string | number, index: number) => (
                    <input
                      key={`index-${index}`}
                      ref={(el) => el && (inputRefs.current[index] = el)}
                      inputMode="numeric"
                      maxLength={1}
                      name="otp"
                      type="text"
                      value={String(value)}
                      onChange={(e) => onChange(e, index)}
                      onKeyUp={(e) => onKeyUp(e, index)}
                      onKeyDown={(e) => onKeyDown(e)}
                      onPaste={(e) => onPaste(e, index)}
                      className="form-control border-bottom-0 act-otpinput"
                      autoComplete="off"
                      accessKey={String(index)}
                    />
                  ))}
                </div>
              )}
              {showOtpInput && (
                <button
                  className="act-btn act-btn-primary"
                  disabled={arrayValue.join('').length !== 6}
                  onClick={handleVerifyOtp}
                >
                  Verify OTP
                </button>
              )}
            </div>
            <div className="form-floating form-group col-md-5">
              <div className="static-text">Phone Number</div>
              <p className="fs-18 fw-semibold">{data?.phone || '--'}</p>
            </div>
          </div>
        </Card.Body>
      </Card>

      <Card className="mt-4 p-4 pb-3 security_tab">
        <h4 className={styles.head}>Change password</h4>
        <h6 className="fs-18 subtitle txt-gray-40 fw-reg">
          The new password should be 8 characters long
        </h6>
        <Card.Body className="">
          <Formik
            initialValues={initialPasswordValues}
            validationSchema={passwordSchema}
            onSubmit={handleChangePassword}
          >
            <Form className="myaccount_form">
              <div className={`${styles.security_tab} row`}>
                <div
                  className="col-md-4"
                  style={{ padding: '0px 20px 0px 0px' }}
                >
                  <div className="form-floating position-relative">
                    <Field
                      type={showPassword ? 'text' : 'password'}
                      className="form-control act-border-gray fs-20"
                      name="oldPass"
                      id="oldPass"
                      autoComplete="off"
                      placeholder=" "
                    />
                    <label
                      htmlFor="oldPass"
                      style={{ paddingLeft: '0px' }}
                      className="form-label fs-20 "
                    >
                      Type your current password
                    </label>
                    <span
                      className="position-absolute"
                      style={{
                        right: '10px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        cursor: 'pointer',
                      }}
                      onClick={togglePasswordVisibility}
                    >
                      <Image
                        src={showPassword ? EyeOpen : EyeClose}
                        alt="Toggle visibility"
                        style={{ cursor: 'pointer' }}
                      />
                    </span>
                  </div>

                  <ErrorMessage
                    className="error"
                    name="oldPass"
                    component="div"
                  />
                </div>
                <div
                  className=" col-md-4"
                  style={{ padding: '0px 20px 0px 0px' }}
                >
                  <div className="form-floating position-relative">
                    <Field
                      type={showNewPassword ? 'text' : 'password'}
                      className="form-control act-border-gray fs-20"
                      name="newPass"
                      id="newPass"
                      autoComplete="off"
                      placeholder=" "
                    />
                    <label
                      htmlFor="newPass"
                      className="form-label fs-20"
                      style={{ paddingLeft: '0px' }}
                    >
                      Type your new password
                    </label>
                    <span
                      className="position-absolute"
                      style={{
                        right: '10px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        cursor: 'pointer',
                      }}
                      onClick={toggleNewPasswordVisibility}
                    >
                      <Image
                        src={showNewPassword ? EyeOpen : EyeClose}
                        alt="Toggle visibility"
                        style={{ cursor: 'pointer' }}
                      />
                    </span>
                  </div>
                  <ErrorMessage
                    className="error"
                    name="newPass"
                    component="div"
                  />
                </div>
                <div
                  className="col-md-4"
                  style={{ padding: '0px 20px 0px 0px' }}
                >
                  <div className="form-floating position-relative">
                    <Field
                      type={showConfirmPassword ? 'text' : 'password'}
                      className="form-control act-border-gray fs-20"
                      name="retypePass"
                      id="retypePass"
                      autoComplete="off"
                      placeholder=" "
                    />
                    <label
                      htmlFor="retypePass"
                      className="form-label fs-20"
                      style={{ paddingLeft: '0px' }}
                    >
                      Re-type your password
                    </label>
                    <span
                      className="position-absolute"
                      style={{
                        right: '10px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        cursor: 'pointer',
                      }}
                      onClick={toggleConfirmPasswordVisibility}
                    >
                      <Image
                        src={showConfirmPassword ? EyeOpen : EyeClose}
                        alt="Toggle visibility"
                        style={{ cursor: 'pointer' }}
                      />
                    </span>
                  </div>
                  <ErrorMessage
                    className="error"
                    name="retypePass"
                    component="div"
                  />
                </div>
              </div>
              <div className="d-md-flex mt-4 gy-3">
                <div>
                  <button type="submit" className="act-btn act-btn-primary">
                    Save password
                  </button>
                </div>
                <div className="ms-md-3 mt-md-0 mt-3">
                  <button
                    onClick={() =>
                      router.push('/companies/login/forgot-password')
                    }
                    type="button"
                    className="act-btn act-border act-border-gray"
                  >
                    Forgot password
                  </button>
                </div>
              </div>
            </Form>
          </Formik>
        </Card.Body>
      </Card>

      <Card className="mt-4 p-4 pb-3 security_tab">
        <h4 className={styles.head}>Account Control</h4>
        <Card.Body className="ps-0">
          <Formik
            initialValues={initialValues}
            validationSchema={addTeamSchema}
            onSubmit={async (values: any) => {
              handleAddMember(values)
            }}
          >
            {({ values, isValid, dirty, setFieldValue }) => (
              <Form>
                <FieldArray name="teamMember">
                  {({ remove }) => (
                    <div className="myaccount_form">
                      {values.teamMember.length > 0 &&
                        values.teamMember.map((member: any, index: any) => (
                          <div className="row" key={index}>
                            <h5 className="fw-semibold">Team Member</h5>
                            <div className="form-floating col-md-4">
                              <Field
                                type="text"
                                className="form-control act-border-gray fs-20"
                                name={`teamMember.${index}.name`}
                                id={`teamMember.${index}.name`}
                                autoComplete="off"
                                placeholder=" "
                                disabled={
                                  data?.access_role === 'Admin' ? false : true
                                }
                              />
                              <label
                                htmlFor={`teamMember.${index}.name`}
                                className="form-label fs-20"
                              >
                                Name
                              </label>
                              <ErrorMessage
                                className="error"
                                name={`teamMember.${index}.name`}
                                component="div"
                              />
                            </div>
                            <div className="form-floating col-md-4">
                              <Field
                                name={`teamMember.${index}.designation`}
                                render={({ field }: any) => (
                                  <CustomDropdown
                                    {...field}
                                    placeholder="Select designation"
                                    values={roles}
                                    onChange={(selected: any) => {
                                      setRoles(selected)
                                      setFieldValue(
                                        `teamMember[${index}].designation`,
                                        selected[0]?.value,
                                      )
                                    }}
                                    disabled={
                                      data?.access_role === 'Admin'
                                        ? false
                                        : true
                                    }
                                    options={options}
                                    labelShow
                                  />
                                )}
                              />
                              <ErrorMessage
                                className="error"
                                name={`teamMember.${index}.designation`}
                                component="div"
                              />
                            </div>
                            <div className="form-floating col-md-4">
                              <Field
                                type="text"
                                className="form-control act-border-gray fs-20"
                                name={`teamMember.${index}.email`}
                                id={`teamMember.${index}.email`}
                                autoComplete="off"
                                placeholder=" "
                                disabled={
                                  data?.access_role === 'Admin' ? false : true
                                }
                              />
                              <label
                                htmlFor={`teamMember.${index}.email`}
                                className="form-label fs-20"
                              >
                                Email ID
                              </label>
                              <ErrorMessage
                                className="error"
                                name={`teamMember.${index}.email`}
                                component="div"
                              />
                            </div>
                            {values.teamMember.length > 1 && (
                              <div className="col">
                                <button
                                  type="button"
                                  className="act-btn act-border act-border-pri act-btn--sm mb-4"
                                  onClick={() => remove(index)}
                                >
                                  Delete
                                </button>
                              </div>
                            )}
                          </div>
                        ))}
                      {/* <button
                        type="button"
                        className="act-btn act-btn-primary"
                        onClick={() =>
                          push({
                            name: '',
                            designation: '',
                            email: '',
                          })
                        }
                      >
                        Add Team Member
                      </button> */}
                      {data?.team_data?.length !== 1 &&
                        data?.access_role === 'Admin' && (
                          <button
                            type="submit"
                            disabled={!dirty || !isValid}
                            className="act-btn act-btn-primary mt-2"
                          >
                            Add Team Member
                          </button>
                        )}
                    </div>
                  )}
                </FieldArray>
              </Form>
            )}
          </Formik>
          {data?.team_data?.length >= 1 && data?.access_role === 'Admin' && (
            <div className="mt-4">
              <button
                className="act-btn act-btn-primary"
                onClick={() => setShowmodal(true)}
              >
                Delete
              </button>
            </div>
          )}
        </Card.Body>
      </Card>

      {/* Delete functionality Commanded by karan 0n 03/07/2024
      <Card className="mt-4 p-4 pb-3 security_tab">
        <h4 className={styles.head}>Remove this account from Actualized</h4>
        <h6 className="fs-18 subtitle txt-gray-40 fw-reg">
          If removed, {data?.first_name} will lose access to connected
          experience.
        </h6>
        <div className="my-3">
          <button
            onClick={handleDeleteAccount}
            type="button"
            className="act-btn act-border act-border-pri"
          >
            Delete Account
          </button>
        </div>
      </Card> */}
      <CustomModal
        dynamicClass="act-modal-sm"
        isOpen={showModal}
        closeModal={() => setShowmodal(false)}
        content={
          <Decline
            onSureClick={handleDeleteTeammember}
            onCloseModal={() => setShowmodal(false)}
            type="Delete"
            data={''}
          />
        }
      />
    </div>
  )
}

export default SecurityInfo
