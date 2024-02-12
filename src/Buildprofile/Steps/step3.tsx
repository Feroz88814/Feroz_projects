import React, { useState, useEffect } from 'react'
import styles from '../../Onboarding/Common/StepComponent/StepsComponent.module.scss'
import { ErrorMessage, Field, Formik } from 'formik'
import textbox from '../../Onboarding/Common/Onboarding.module.scss'
import { Form } from 'react-bootstrap'
interface RegistrationFormValues {
  email: string
  labelTexts: string[]
}

const Step3 = () => {
  const totalSteps = 4
  const [currentStep, setCurrentStep] = useState(1)
  // const [submittedEmail, setSubmittedEmail] = useState('')

  useEffect(() => {
    const body = document.body
    if (body) {
      body.classList.add('removeframeborder')
      return () => {
        body.classList.remove('removeframeborder')
      }
    }
  }, [])

  const handleContinue = (values: RegistrationFormValues) => {
    console.log('Handling continue for step:', currentStep)
    console.log('Form values:', values)
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }
  const [text, setText] = useState('')
  const maxCharacters = 100

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    const newText = event.target.value
    if (newText.length <= maxCharacters) {
      setText(newText)
    }
  }

  const remainingCharacters = maxCharacters - text.length

  return (
    <div>
      <Formik
        initialValues={{ email: '', labelTexts: [''] }}
        // validationSchema={
        //   currentStep === 1
        //     ? Yup.object({
        //         email: Yup.string()
        //           .matches(
        //             /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}$/,
        //             'Invalid email address',
        //           )
        //           .required('Enter your email address'),
        //       })
        //     : null

        // }
        // onSubmit={handleContinue}
        onSubmit={(values) => {
          console.log(values)
          handleContinue(values) // Proceed to the next step
        }}
      >
        <Form>
          <div className="col-md-10">
            <h1
              className={`${styles.act_stepsContent_heading} fw-semibold fs-32`}
            >
              The CEO leading your company is:
            </h1>

            <div className="form-floating form-group act-bgtransparent my-3 me-xl-5 pe-xl-5 col-md-12">
              <Field
                type="ticket_symbol"
                className="form-control fs-20"
                name="ticket_symbol"
                id="ticket_symbol"
                autoComplete="off"
                placeholder=" "
              />
              <label htmlFor="floatingInput" className="form-label fs-20">
                CEO’s Name *
              </label>
              <ErrorMessage className="error" name="email" component="div" />
            </div>
            <br />

            <h1
              className={`${styles.act_stepsContent_heading} fw-semibold fs-32`}
            >
              A brief overview of your <br /> company’s business:
            </h1>
            <div className="form-floating form-group act-bgtransparent my-3 me-xl-12 pe-xl-5">
              <Form.Group controlId="exampleForm.ControlTextarea1 ">
                <Form.Control
                  as="textarea"
                  className={`${textbox.company_box_area}`}
                  placeholder="Enter your message here"
                  rows={4}
                  value={text}
                  onChange={handleChange}
                />
                <small className={remainingCharacters < 0 ? 'text-danger' : ''}>
                  {remainingCharacters} characters remaining
                </small>
              </Form.Group>
            </div>
          </div>
        </Form>
      </Formik>
    </div>
  )
}

export default Step3
