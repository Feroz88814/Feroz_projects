import React, { useEffect, useState } from 'react'
import styles from '../../Onboarding/Common/StepComponent/StepsComponent.module.scss'
// import textbox from '../../Onboarding/Common/Onboarding.module.scss'
import { Form } from 'react-bootstrap'
import { useRemoveBodyBorder } from '../../Components/Common/Methods'

const Step3 = ({
  handleSelectedvalues,
  alldata,
  errors,
  setErrorComp,
}: any) => {
  useRemoveBodyBorder()
  const [text, setText] = useState<any>()
  const [charCount, setCharCount] = useState<number>(100)
  const [name, setName] = useState()
  const handleChangename = (event: any) => {
    setName(event.target.value)
    setErrorComp({
      ceo_name:
        event.target.value === ''
          ? `CEO's Name is required`
          : event.target.value?.trim() === ''
            ? `Invalid CEO's Name`
            : '',
      company_overview: errors?.company_overview,
    })
  }
  useEffect(() => {
    setName(alldata?.ceo_name)
    setText(alldata?.company_overview)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleChangeText = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const inputText = event.target.value
    if (inputText.length <= 100) {
      setText(inputText)
      setCharCount(100 - inputText.length)
    }
    setErrorComp({
      ceo_name: errors?.ceo_name,
      company_overview:
        inputText === ''
          ? `Company overview is required`
          : inputText?.trim() === '' || inputText === undefined
            ? `Invalid Company overview`
            : '',
    })
  }

  useEffect(() => {
    handleSelectedvalues({ ceo_name: name, company_overview: text })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name, text])
  return (
    <div className="mt-3">
      <div className="col-md-10">
        <h1 className={`${styles.act_stepsContent_heading} fw-semibold fs-32`}>
          The CEO leading your company is:
        </h1>

        <div className="form-floating form-group act-bgtransparent my-3 me-xl-5 pe-xl-5 col-md-12">
          <Form.Group controlId="">
            <Form.Control
              type="text"
              className="form-control fs-20 p-3"
              style={{ borderRadius: '0px' }}
              name="name"
              id="name"
              value={name}
              autoComplete="off"
              placeholder="CEO's Name"
              onChange={handleChangename}
            />
          </Form.Group>
          {errors?.ceo_name && (
            <div style={{ color: 'red', marginTop: '1rem' }}>
              <div>{errors?.ceo_name}</div>
            </div>
          )}
        </div>
        <br />

        <h1 className={`${styles.act_stepsContent_heading} fw-semibold fs-32`}>
          A brief overview of your <br /> company’s business:
        </h1>
        <div className="form-floating form-group act-bgtransparent my-3 me-xl-12 pe-xl-5">
          <textarea
            rows={4}
            className={`w-100 p-3 ${styles.textarea}`}
            placeholder="Enter your message here"
            style={{ borderRadius: '12px' }}
            value={text}
            maxLength={100}
            onChange={handleChangeText}
          ></textarea>
          <div>
            {charCount >= 0
              ? `${charCount} characters remaining`
              : 'Maximum characters reached'}
          </div>
          {errors?.company_overview && (
            <div style={{ color: 'red', marginTop: '1rem' }}>
              <div>{errors?.company_overview}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Step3
