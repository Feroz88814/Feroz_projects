import React, { useEffect, useState } from 'react'
import styles from './Contact.module.scss'
import { Container } from 'react-bootstrap'
import * as Yup from 'yup'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import axios from 'axios'
import { CustomDropdown } from '../customDropdown'
import { showToast } from '../Common/Methods'
function ContactUs({ heading, faqheading, lookingfor }: any) {
  const initialValues = {
    labelText: '',
    email: '',
    company: '',
    message: '',
    selectedOption: '',
  }

  const validationSchema = Yup.object({
    labelText: Yup.string()
      .required('Enter your name')
      .min(3, 'Label text must be at least 3 characters')
      .matches(/^[^0-9\s]/, 'Name must not start with a number or space'),

    email: Yup.string().email().required('Enter your email address'),
    company: Yup.string()
      .required('Enter your company')
      .min(3, 'Company name must be at least 3 characters')
      .matches(
        /^[^0-9\s]/,
        'Company name must not start with a number or space',
      ),
    message: Yup.string()
      .required('Enter your message')
      .min(3, 'Message must be at least 3 characters')
      .matches(/^[^0-9\s]/, 'Message must not start with a number or space'),
    selectedOption: Yup.string().required('Select an option'),
  })

  const [selected, setSelected] = React.useState([])

  const onSubmit = (values: any, { resetForm }: any) => {
    const formData = new FormData()
    formData.append('email-id', values.email)
    formData.append('full-name', values.labelText)
    formData.append('message', values.message)
    formData.append('lookingfor', values.selectedOption)
    formData.append('company', values.company)
    axios
      .post(
        'https://terra-cms.irepo.in/actualized-cms/wp-json/contact-form-7/v1/contact-forms/6/feedback',
        formData,
      )
      .then((res) => showToast(res.data.message, 'success'))
      .catch((err) => showToast(err.message))
      .finally(() => {
        resetForm()
        setSelected([])
      })
  }
  const [options, setOptions] = useState()
  // const options = [
  //   { value: 'option1', label: 'Option 1' },
  //   { value: 'option2', label: 'Option 2' },
  //   { value: 'option3', label: 'Option 3' },
  // ]
  useEffect(() => {
    const lookingOptions = lookingfor?.map((el: any) => ({
      value: el.form_option,
      label: el.form_option,
    }))
    setOptions(lookingOptions)
  }, [lookingfor])
  return (
    <div>
      <div className={styles.emptyHeight}></div>
      <section className={styles.cantact_banner}>
        <Container className={styles.conatct_container}>
          <h1 className="h2 act-textgradient--sec">{heading}</h1>
          <h2 className="h2 txt-primary fw-medium">{faqheading}</h2>
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={onSubmit}
          >
            <Form className="contact_form row">
              <div className="form-floating form-group col-md-6">
                <Field
                  type="text"
                  className="form-control  fs-20"
                  name="labelText"
                  id="labelText"
                  autocomplete="off"
                  placeholder=" "
                />
                <label htmlFor="floatingInput" className="form-label fs-20">
                  Name
                </label>
                <ErrorMessage
                  className="error"
                  name="labelText"
                  component="div"
                />
              </div>

              <div className="form-floating form-group col-md-6">
                <Field
                  type="email"
                  className="form-control  fs-20"
                  name="email"
                  id="email"
                  autocomplete="off"
                  placeholder=" "
                />
                <label htmlFor="floatingInput" className="form-label fs-20">
                  Email Address
                </label>
                <ErrorMessage className="error" name="email" component="div" />
              </div>

              <div className="form-floating form-group col-md-6">
                <Field
                  type="text"
                  className="form-control  fs-20"
                  name="company"
                  id="company"
                  placeholder=" "
                />
                <label htmlFor="floatingInput" className="form-label fs-20">
                  Company
                </label>
                <ErrorMessage
                  className="error"
                  name="company"
                  component="div"
                />
              </div>

              <div className={`form-group col-md-6`}>
                <Field
                  name="selectedOption"
                  render={({ field, form }: any) => (
                    <CustomDropdown
                      {...field}
                      placeholder="I am looking for"
                      options={options}
                      values={selected}
                      onChange={(selected: any) => {
                        form.setFieldValue(
                          'selectedOption',
                          selected[0]?.value || '',
                        )
                        setSelected(selected)
                      }}
                    />
                  )}
                />
                <ErrorMessage
                  className="error"
                  name="selectedOption"
                  component="div"
                />
              </div>

              <div className="form-group col-md-6">
                <label htmlFor="floatingInput" className="form-label fs-20">
                  Your message to us
                </label>
                <Field
                  as="textarea"
                  className="form-control fs-20"
                  name="message"
                  id="message"
                  placeholder=""
                />
                <ErrorMessage
                  className="error"
                  name="message"
                  component="div"
                />
              </div>
              <div className="col-md-12 mt-2 mt-md-3">
                <button
                  type="submit"
                  className="act-btn act-btn-primary w-auto"
                >
                  Submit
                </button>
              </div>
            </Form>
          </Formik>
        </Container>
      </section>
    </div>
  )
}

export default ContactUs
