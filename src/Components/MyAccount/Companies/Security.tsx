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

const SecurityInfo = ({ data, predata }: any) => {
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
  const passwordSchema = Yup.object({
    oldPass: Yup.string().required('Enter current password'),
    newPass: Yup.string().required('Enter new password'),
    retypePass: Yup.string().required('Enter retype your password'),
  })

  const [roles, setRoles] = useState()
  const handleChangePassword = (data: any) => {
    const pwdData = {
      current_password: data.oldPass,
      new_password: data.newPass,
      confirm_password: data.retypePass,
    }
    changeCompanyPassword(pwdData)
      .then(() => {
        localStorage.removeItem('actu_token')
        localStorage.removeItem('userDetails')
        router.push('/login')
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
        <h4>Security</h4>
        <Card.Body className="ps-0">
          <div className={`${styles.security_tab} row `}>
            <div className="form-floating form-group col ">
              <div className="static-text">Email Id</div>
              <p className="fs-18 fw-semibold">
                {data?.email || 'christie.rose@gmail.com'}
              </p>
            </div>
            <div className="form-floating form-group col">
              <div className="static-text">Phone Number</div>
              <p className="fs-18 fw-semibold">{data?.phone || '9899898989'}</p>
            </div>
          </div>
        </Card.Body>
      </Card>
      <Card className="mt-4 p-4 pb-3 security_tab">
        <h4>Change password</h4>
        <h6 className="fs-18 subtitle">
          The new password should be 8 characters long
        </h6>
        <Card.Body className="ps-0">
          <Formik
            initialValues={changePassword}
            validationSchema={passwordSchema}
            onSubmit={handleChangePassword}
          >
            <Form className="myaccount_form row">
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
                    type="text"
                    className="form-control act-border-gray fs-20"
                    name="retypePass"
                    id="retypePass"
                    autocomplete="off"
                    placeholder=" "
                  />
                  <label htmlFor="floatingInput" className="form-label fs-20">
                    Retype your password
                  </label>
                  <ErrorMessage
                    className="error"
                    name="retypePass"
                    component="div"
                  />
                </div>
                <div className="row mt-4 gy-3">
                  <div className="col-md-3">
                    <button type="submit" className="act-btn act-btn-primary">
                      Save password
                    </button>
                  </div>
                  <div className="col-md-3">
                    <button type="button" className="act-btn act-border-gray">
                      Forgot password
                    </button>
                  </div>
                </div>
              </div>
            </Form>
          </Formik>
        </Card.Body>
      </Card>
      <Card className="mt-4 p-4 pb-3 security_tab">
        <h4>Account Control</h4>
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
        <h4>Remove this account from Actualized</h4>
        <h6 className="fs-18 subtitle">
          The new password should be 8 characters long
        </h6>
        <div className={`${styles.security_tab} row mt-2 mb-4`}>
          <div className="col-6">
            <button
              type="submit"
              className="act-btn act-border act-border-pri"
              onClick={handleDeleteAccount}
            >
              Delete Account
            </button>
          </div>
        </div>
      </Card>
    </div>
  )
}
export default SecurityInfo
