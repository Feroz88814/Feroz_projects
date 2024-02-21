import React, { useState } from 'react'
import { useRouter } from 'next/router';
// import styles from '../../Onboarding/Common/Onboarding.module.scss'
import style from '../jobpreference.module.scss'
import { Col, Row } from 'react-bootstrap';
import CEOImg from '../../../public/images/JobPreference/step1_img.png'
import BackImg from '../../../public/images/JobPreference/arrow-narrow-left.svg'
import Image from 'next/image';
import CustomDropdown from '../../Components/customDropdown/MultiSelect'
import RangeSlider from '../../Components/Common/rangeInput'

const options = [
    {
      value: 'CTO',
      label: 'Chief Technology Officer (CTO)'
    },
    {
      value: 'CFO',
      label: 'Chief Financial Officer (CFO)'
    }
];

const countryOptions = [
    {
      value: 'Google',
      label: 'Google'
    },
    {
      value: 'IBM',
      label: 'IBM'
    },
    {
      value: 'Amazon',
      label: 'Amazon'
    }
];

const locationOptions = [
    {
      value: 'Los Angeles, California ',
      label: 'Los Angeles, California '
    },
    {
      value: 'Chicago',
      label: 'Chicago'
    },
    {
      value: 'Dallas, Texas',
      label: 'Dallas, Texas'
    }
];

const sliderOptions = [
    { label: 'Option 1', value: 10 },
    { label: 'Option 2', value: 20 },
    { label: 'Option 3', value: 30 },
    // Add more options as needed
];

const Question = () => {

    const router = useRouter();
    const [step, setStep] = useState(1);
    // const [formData, setFormData] = useState({
    //     name: '',
    //     email: '',
    //     password: ''
    // });

    // const handleChange = (e:any) => {
    //     const { name, value } = e.target;
    //     setFormData(prevState => ({
    //     ...prevState,
    //     [name]: value
    //     }));
    // };

    const handleSubmit = (e:any) => {
        e.preventDefault();
        if (step === 4) {
        // Handle form submission when all steps are completed
        // console.log(formData);
        router.push('/jobPreference/Success'); // Redirect to success page after form submission
        } else {
        // Proceed to the next step
        setStep(prevStep => prevStep + 1);
        }
    };

    const handleBack = () => {
        // Go back to the previous step
        if (step === 1) {
            // Navigate to the previous page if step is 1
            router.back();
        } else {
            // Go back to the previous step
            setStep(prevStep => prevStep - 1);
        }
    };
    
    

    const [selectedValue, setSelectedOption] = useState(null);
    const valueChange = (selectedValue:any) => {
        setSelectedOption(selectedValue);
        console.log('Selected value:', selectedValue); // Print selected value
    };

    

    const [value, setValue] = useState<[number,number]>([0,sliderOptions[0].value]);

    const handleSliderChange = (newValue: number | number[]) => {
        setValue(newValue as unknown as  any);
    };
    // ${styles.act_onboardContent} ${styles.act_onboardContent__steps}
    return (
        <div className={` ${style.job_questions} position-relative`}>
            <div>
                {step === 1 && (
                    <form onSubmit={handleSubmit} className={style.glbl_stepfrm}>
                        <Row>
                            <Col md={6}>
                                <div className={style.frm_sp}>
                                <div>
                                <Image onClick={handleBack} src={BackImg} alt="Back-arrow" className={style.back_img} />
                                <h2>Job role I am interested in</h2>
                                <div className="form-floating form-group">
                                    <CustomDropdown
                                    placeholder="Add a role"
                                    value={selectedValue}
                                    onChange={valueChange}
                                    options={options}
                                    />
                                    {selectedValue && (
                                        <p>Selected value: {selectedValue}</p>
                                    )}
                                </div>
                                </div>
                                <div>
                                <button type="submit" className='act-btn act-btn-primary fs-16'>Continue</button>
                                </div>
                                </div>
                            </Col>
                            <Col md={6}>
                                <figure>
                                    <Image src={CEOImg} alt="Ceo-img" className='img-fluid' />
                                </figure>
                            </Col>
                        </Row>
                    </form>
                )}
                {step === 2 && (
                    <form onSubmit={handleSubmit} className={style.glbl_stepfrm}>
                        <Row>
                            <Col md={6}>
                                <div className={style.frm_sp}>
                                <div>
                                <Image onClick={handleBack} src={BackImg} alt="Back-arrow" className={style.back_img} />
                                <h2>Companies I may want to work with</h2>
                                <div className="form-floating form-group">
                                    <CustomDropdown
                                    placeholder="Add a role"
                                    options={countryOptions}
                                    />
                                </div>
                                </div>
                                <div>
                                <button type="submit" className='act-btn act-btn-primary fs-16'>Continue</button>
                                </div>
                                </div>
                            </Col>
                            <Col md={6}>
                                <figure>
                                    <Image src={CEOImg} alt="Ceo-img" className='img-fluid' />
                                </figure>
                            </Col>
                        </Row>
                    </form>
                )}
                {step === 3 && (
                    <form onSubmit={handleSubmit} className={style.glbl_stepfrm}>
                        <Row>
                            <Col md={6}>
                                <div className={style.frm_sp}>
                                <div>
                                <Image onClick={handleBack} src={BackImg} alt="Back-arrow" className={style.back_img} />
                                <h2>Preferred Locations</h2>
                                <div className="form-floating form-group">
                                    <CustomDropdown
                                    placeholder="Add a role"
                                    options={locationOptions}
                                    />
                                </div>
                                </div>
                                <div>
                                <button type="submit" className='act-btn act-btn-primary fs-16'>Continue</button>
                                </div>
                                </div>
                            </Col>
                            <Col md={6}>
                                <figure>
                                    <Image src={CEOImg} alt="Ceo-img" className='img-fluid' />
                                </figure>
                            </Col>
                        </Row>
                    </form>
                )}
                {step === 4 && (
                    <form onSubmit={handleSubmit} className={style.glbl_stepfrm}>
                        <Row>
                            <Col md={6}>
                                <div className={style.frm_sp}>
                                <div>
                                <Image onClick={handleBack} src={BackImg} alt="Back-arrow" className={style.back_img} />
                                <h2>Minimum expected increase in Total compenstion</h2>
                                <p>We will not share this data with prospective employers. This data will help Actualized match you better.</p>
                                <div className="form-floating form-group">
                                    {/* <CustomDropdown
                                    placeholder="Add a role"
                                    options={locationOptions}
                                    /> */}
                                    <RangeSlider
                                        min={0}
                                        max={100}
                                        value={value}
                                        unit={"%"}
                                        onChange={handleSliderChange}
                                    />
                                    <p>Selected value: {value}</p>
                                </div>
                                </div>
                                <div>
                                <button type="submit" className='act-btn act-btn-primary fs-16'>Continue</button>
                                </div>
                                </div>
                            </Col>
                            <Col md={6}>
                                <figure>
                                    <Image src={CEOImg} alt="Ceo-img" className='img-fluid' />
                                </figure>
                            </Col>
                        </Row>
                    </form>
                )}
            </div>
        </div>
    )
}

export default Question