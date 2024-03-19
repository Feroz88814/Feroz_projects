import React, { useState } from 'react'
import { useRouter } from 'next/router'
import style from '../jobpreference.module.scss'
import { Col, Row } from 'react-bootstrap'
import CEOImg from '../../../public/images/JobPreference/step1_img.png'
import Image from 'next/image'
import RangeSlider from '../../Components/Common/rangeInput'
import MultiSelect from '../../Components/customDropdown/MultiSelect'
import Step from '../../Onboarding/Common/StepComponent/step'
import BackIcon from '../../Components/Common/BackIcon'
import JobRolesCard from './JobRolesCard'

const options = [
  { label: 'CTO', value: 'CTO' },
  { label: 'GC', value: 'GC' },
  { label: 'CXO', value: 'CXO' },
  { label: 'CDO', value: 'CDO' },
  { label: 'CHRO', value: 'CHRO' },
  { label: 'CSO', value: 'CSO' },
  { label: 'CDO', value: 'CzO' },
  { label: 'CEO', value: 'CEO' },
  { label: 'CIO', value: 'CIO' },
  { label: 'CFO', value: 'CFO' },
  { label: 'CMO', value: 'CMO' },
  { label: 'CCO', value: 'CCO' },
  { label: 'CPO', value: 'CPO' },
  { label: 'CAO', value: 'CAO' },
  { label: 'CGO', value: 'CGO' },
]

const sliderOptions = [
  { label: 'Option 1', value: 10 },
  { label: 'Option 2', value: 20 },
  { label: 'Option 3', value: 30 },
]

const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({
  children,
  ...props
}) => (
  <button {...props} type="submit" className="act-btn act-btn-primary fs-16">
    {children}
  </button>
)

const Question = () => {
  const [jobRoles, setJobRoles] = useState<any[]>([])
  const [Companies, setCompanies] = useState([])
  const router = useRouter()
  const [step, setStep] = useState(1)

  const handleSubmit = (e: any) => {
    e.preventDefault()
    if (step === 3) {
      router.push('/jobPreference/Success') // Redirect to success page after form submission
    } else {
      setStep((prevStep) => prevStep + 1)
    }
  }

  const handleBack = () => {
    if (step === 1) {
      router.back()
    } else {
      setStep((prevStep) => prevStep - 1)
    }
  }

  const [value, setValue] = useState<[number, number]>([
    0,
    sliderOptions[0].value,
  ])

  const handleSliderChange = (newValue: any) => {
    setValue(newValue)
  }

  return (
    <div className={` ${style.job_questions} position-relative`}>
      <Step currentStep={step} stepNumber={1}>
        <form onSubmit={handleSubmit} className={style.glbl_stepfrm}>
          <Row className="justify-content-between">
            <Col md={6}>
              <div className={style.frm_sp}>
                <div>
                  <div className={style.back_img} onClick={handleBack}>
                    <BackIcon />
                  </div>
                  <h2>Job role I am interested in</h2>
                  <MultiSelect
                    options={options}
                    setSelectedvalues={setJobRoles}
                    selectedvalues={jobRoles}
                  />
                </div>
                <div>
                  <Button className='mb-3'>Continue</Button>
                </div>
              </div>
            </Col>
            <Col md={5}>
              <JobRolesCard options={options} selectedOptions={jobRoles} />
            </Col>
          </Row>
        </form>
      </Step>
      <Step currentStep={step} stepNumber={2}>
        <form onSubmit={handleSubmit} className={style.glbl_stepfrm}>
          <Row>
            <Col md={6}>
              <div className={style.frm_sp}>
                <div>
                  <div className={style.back_img} onClick={handleBack}>
                    <BackIcon />
                  </div>
                  <h2>Companies I may want to work with</h2>
                  <MultiSelect
                    options={options}
                    setSelectedvalues={setCompanies}
                    selectedvalues={Companies}
                  />
                </div>
                <div>
                  <Button>Continue</Button>
                </div>
              </div>
            </Col>
            <Col md={6}>
              <Image src={CEOImg} alt="Ceo-img" className="img-fluid" />
            </Col>
          </Row>
        </form>
      </Step>

      <Step currentStep={step} stepNumber={3}>
        <form onSubmit={handleSubmit} className={style.glbl_stepfrm}>
          <Row>
            <Col md={6}>
              <div className={style.frm_sp}>
                <div>
                  <div className={style.back_img} onClick={handleBack}>
                    <BackIcon />
                  </div>
                  <h2>Minimum expected increase in Total compenstion</h2>
                  <p>
                    We will not share this data with prospective employers. This
                    data will help Actualized match you better.
                  </p>
                  <RangeSlider
                    min={0}
                    max={100}
                    value={value}
                    unit={'%'}
                    onChange={handleSliderChange}
                  />
                  <p>Selected value: {value}</p>
                </div>
              </div>
              <div>
                <Button>Continue</Button>
              </div>
            </Col>
            <Col md={6}>
              <Image src={CEOImg} alt="Ceo-img" className="img-fluid" />
            </Col>
          </Row>
        </form>
      </Step>
    </div>
  )
}

export default Question
