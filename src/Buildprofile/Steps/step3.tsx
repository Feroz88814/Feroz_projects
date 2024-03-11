import React, { useEffect, useState } from 'react'
import styles from '../../Onboarding/Common/StepComponent/StepsComponent.module.scss'
import textbox from '../../Onboarding/Common/Onboarding.module.scss'
import { Form } from 'react-bootstrap'
import { useRemoveBodyBorder } from '../../Components/Common/Methods'

const Step3 = ({ handleSelectedvalues, alldata }: any) => {
  useRemoveBodyBorder()
  const [text, setText] = useState<any>()
  const maxCharacters = 100

  const handleChange = (event: any) => {
    const newText = event.target.value
    if (newText.length <= maxCharacters) {
      setText(newText)
    }
  }
  const [name, setName] = useState()
  const handleChangename = (event: any) => {
    setName(event.target.value)
  }
  useEffect(() => {
    setName(alldata?.ceo_name)
    setText(alldata?.company_overview)
  }, [])

  useEffect(() => {
    handleSelectedvalues({ ceo_name: name, company_overview: text })
  }, [name, text])

  const remainingCharacters = text ? maxCharacters - text.length : maxCharacters
  return (
    <div>
      <div className="col-md-10">
        <h1 className={`${styles.act_stepsContent_heading} fw-semibold fs-32`}>
          The CEO leading your company is:
        </h1>

        <div className="form-floating form-group act-bgtransparent my-3 me-xl-5 pe-xl-5 col-md-12">
          <Form.Group controlId="">
            <Form.Control
              type="text"
              className="form-control fs-20"
              name="name"
              id="name"
              value={name}
              autoComplete="off"
              placeholder="CEO’s Name"
              onChange={handleChangename}
            />
          </Form.Group>
        </div>
        <br />

        <h1 className={`${styles.act_stepsContent_heading} fw-semibold fs-32`}>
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
              name="company_overview"
              onChange={handleChange}
            />
            <small className={remainingCharacters < 0 ? 'text-danger' : ''}>
              {remainingCharacters} characters remaining
            </small>
          </Form.Group>
        </div>
      </div>
    </div>
  )
}

export default Step3
