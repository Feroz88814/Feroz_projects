import React from 'react'
import { Card } from 'react-bootstrap'
import * as Yup from 'yup'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import styles from '../Myaccount.module.scss'

const SecurityInfo = ({ data }: any) => {
  const changePassword = {
    oldPass: '',
    newPass: '',
    retypePass: '',
  }

  const passwordSchema = Yup.object({
    oldPass: Yup.string().required('Enter current password'),
    newPass: Yup.string().required('Enter new password'),
    retypePass: Yup.string().required('Enter retype your password'),
  })

  const handleChangePassword = () => {}
  console.log(data, 'data')

  return (
    <div>
      <Card className="mt-4 p-4 pb-3">
        <h4>Security</h4>
        <Card.Body className="ps-0">
          <div className={`${styles.security_tab} row `}>
            <div className="form-floating form-group col ">
              <div className="static-text">Email Id</div>
              <p className="fs-18 fw-semibold">
                {data?.personalInfo?.email || 'christie.rose@gmail.com'}
              </p>
            </div>
            <div className="form-floating form-group col">
              <div className="static-text">Phone Number</div>
              <p className="fs-18 fw-semibold">
                {data?.personalInfo?.phone || '9899898989'}
              </p>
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
    </div>
  )
}
export default SecurityInfo
