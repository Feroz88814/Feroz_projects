import React from 'react'
import { Card } from 'react-bootstrap'
import * as Yup from 'yup'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import styles from '../Myaccount.module.scss'
import { changeCurPassword } from '../../../pages/api/dashboard'
import { showToast } from '../../Common/Methods'
import { useRouter } from 'next/router'

const SecurityInfo = ({ data }: any) => {
  const changePassword = {
    oldPass: '',
    newPass: '',
    retypePass: '',
  }
  const router = useRouter()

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

  const handleChangePassword = (data: any) => {
    const pwdData = {
      current_password: data.oldPass,
      new_password: data.newPass,
      confirm_password: data.retypePass,
    }
    changeCurPassword(pwdData)
      .then((res) => {
        if (res.data.success) {
          showToast(res.data.message, 'success')
          localStorage.clear()
          router.push('/login')
        } else showToast(res.data.message)
      })
      .catch((err) => showToast(err.message))
  }

  return (
    <div>
      <Card className="mt-4 p-4 pb-3">
        <h4 className={styles.head}>Security</h4>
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
        <h4 className={styles.head}>Change password</h4>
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
                    type="password"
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
                    <button
                      onClick={() => router.push('/login/forgot-password')}
                      type="button"
                      className="act-btn act-border-gray"
                    >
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
