import React, { useState } from 'react'
import { Card } from 'react-bootstrap'
import * as Yup from 'yup'
import { ErrorMessage, Field, Form, Formik, FieldArray } from 'formik'
import styles from '../Myaccount.module.scss'
import { CustomDropdown } from '../../customDropdown'
import { changeCompanyPassword } from '../../../pages/api/companyMyAccount'
import { useRouter } from 'next/router'
import { showToast } from '../../Common/Methods'
//import { deleteMyaccount } from '../../../pages/api/companiesLite'
import EyeCLose from '../../../../public/images/eyeclose.svg';
import EyeOpen from '../../../../public/images/eyeopen.svg';
import Image from 'next/image'

const SecurityInfo = ({ data, predata }: any) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };
  const router = useRouter()
  const changePassword = {
    oldPass: '',
    newPass: '',
    retypePass: '',
  }
  const initialValues = {
    teamMember: [
      {
        name: '',
        designation: '',
        email: '',
      },
    ],
  }
  const options = [
    { value: 'Chief Exectutive Officer', label: 'Chief Exectutive Officer' },
    { value: 'C-Suite Executive', label: 'C-Suite Executive' },
    { value: 'C-Level Successor', label: 'C-Level Successor' },
  ]
  const passwordSchema = Yup.object().shape({
    oldPass: Yup.string().required('Enter current password'),
    newPass: Yup.string()
      .required('Enter new password')
      .test(
        'passwords-match',
        'New password must not match old password',
        function (value) {
          const oldPassword = this.parent.oldPass
          return oldPassword && value !== oldPassword
        },
      )
      .matches(
        /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        'Password must contain at least 8 characters, one letter, one number, and one special character',
      ),
    retypePass: Yup.string()
      .required('Re-enter your password')
      .oneOf([Yup.ref('newPass'), ''], 'Passwords must match'),
  })

  const [roles, setRoles] = useState()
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
        } else showToast(res.data.message)
      })
      .catch((err) => showToast(err.message))
  }

  const handleDeleteAccount = () => {
    console.log(predata)
    // deleteMyaccount(data?.company_id).then((res: any) => {
    //   if (res?.data.success) {
    //     showToast('Account deleted successfully', 'success')
    //   } else {
    //     showToast('Something went wrong, please try again later', 'error')
    //   }
    // })
  }

  return (
    <div>
      <Card className="mt-4 p-4 pb-3">
        <h4 className={styles.head}>Security</h4>
        <Card.Body className="px-0">
          <div className={`${styles.security_tab} row `}>
            <div className="form-floating form-group col-md-5 ">
              <div className="static-text">Email Id</div>
              <p className="fs-18 fw-semibold">{data?.email}</p>
            </div>
            <div className="form-floating form-group col-md-5">
              <div className="static-text">Phone Number</div>
              <p className="fs-18 fw-semibold">{data?.phone}</p>
            </div>
          </div>
        </Card.Body>
      </Card>
      <Card className="mt-4 p-4 pb-3 security_tab">
        <h4 className={styles.head}>Change password</h4>
        <h6 className="fs-18 subtitle txt-gray-40 fw-reg">
          The new password should be 8 characters long
        </h6>
        <Card.Body className="ps-0">
          <Formik
            initialValues={changePassword}
            validationSchema={passwordSchema}
            onSubmit={handleChangePassword}
          >
            <Form className="myaccount_form">
              <div className={`${styles.security_tab} row `}>
                <div className="form-floating col-md-4">
                  <Field
                    type="password"
                    className="form-control act-border-gray fs-20"
                    name="oldPass"
                    id="oldPass"
                    autocomplete="off"
                    placeholder=" "
                  />
                  <label htmlFor="floatingInput" className="form-label fs-20">
                    Type your current password
                  </label>
                  <span
                    className="position-absolute"
                    style={{ right: '10px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer' }}
                    onClick={togglePasswordVisibility}
                  >
                    {/* <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} /> */}
                    {showPassword ? <Image src={EyeCLose} alt="" style={{ right: '10px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer' }} /> : <Image src={EyeOpen} alt="" style={{ right: '10px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer' }} />}
                  </span>
                  <ErrorMessage
                    className="error"
                    name="oldPass"
                    component="div"
                  />
                </div>
                <div className="form-floating col-md-4">
                  <Field
                    type="password"
                    className="form-control act-border-gray fs-20"
                    name="newPass"
                    id="newPass"
                    autocomplete="off"
                    placeholder=" "
                  />
                  <label htmlFor="floatingInput" className="form-label fs-20">
                    Type your new password
                  </label>
                  <ErrorMessage
                    className="error"
                    name="newPass"
                    component="div"
                  />
                </div>
                <div className="form-floating col-md-4">
                  <Field
                    type="password"
                    className="form-control act-border-gray fs-20"
                    name="retypePass"
                    id="retypePass"
                    autocomplete="off"
                    placeholder=" "
                  />
                  <label htmlFor="floatingInput" className="form-label fs-20">
                    Re-type your password
                  </label>
                  <span
                    className="position-absolute"
                    style={{ right: '10px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer' }}
                    onClick={toggleConfirmPasswordVisibility}
                  >
                    {/* <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} /> */}
                    {showConfirmPassword ? <Image src={EyeOpen} alt="" style={{ right: '10px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer' }} /> : <Image src={EyeCLose} alt="" style={{ right: '10px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer' }} />}
                  </span>
                  <ErrorMessage
                    className="error"
                    name="retypePass"
                    component="div"
                  />
                </div>
              </div>
              <div className="d-md-flex mt-4 gy-3">
                <div className="">
                  <button type="submit" className="act-btn act-btn-primary">
                    Save password
                  </button>
                </div>
                <div className="ms-md-3 mt-md-0 mt-3">
                  <button
                    onClick={() => router.push('/companies/login/forgot-password')}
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
            onSubmit={async (values) => {
              alert(JSON.stringify(values, null, 2))
            }}
          >
            {({ values }) => (
              <Form>
                <FieldArray name="teamMember">
                  {({ remove, push }) => (
                    <div className="myaccount_form">
                      {values.teamMember.length > 0 &&
                        values.teamMember.map((member, index) => (
                          <div className="row" key={index}>
                            <h5 className="fw-semibold">
                              Team Member {index + 1}
                            </h5>
                            <div className="form-floating col-md-4">
                              <Field
                                type="text"
                                className="form-control act-border-gray fs-20"
                                name={`teamMember.${index}.name`}
                                id={`teamMember.${index}.name`}
                                autocomplete="off"
                                placeholder=" "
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
                                    onChange={(selected: any) =>
                                      setRoles(selected)
                                    }
                                    options={options}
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
                                autocomplete="off"
                                placeholder=" "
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
                      <button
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
                      </button>
                    </div>
                  )}
                </FieldArray>
                {/* <div>
                  <button type="submit" className="act-btn act-btn-primary">
                    Save password
                  </button>
                </div> */}
              </Form>
            )}
          </Formik>
        </Card.Body>
      </Card>
      <Card className="mt-4 p-4 pb-3 security_tab">
        <h4 className={styles.head}>Remove this account from Actualized</h4>
        <h6 className="fs-18 subtitle  txt-gray-40 fw-reg">
          If removed, {data?.first_name} will lose access to connected experience.
        </h6>
        <div className="my-3">
          <button
            onClick={handleDeleteAccount}
            type="submit"
            className="act-btn act-border act-border-pri"
          >
            Delete Account
          </button>
        </div>
      </Card>
    </div>
  )
}
export default SecurityInfo
