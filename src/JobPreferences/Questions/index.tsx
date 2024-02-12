import React, { useState } from 'react'
import { useRouter } from 'next/router';
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import style from '../jobpreference.module.scss'

function index() {

    const router = useRouter();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });

    const handleChange = (e:any) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
        ...prevState,
        [name]: value
        }));
    };

    const handleSubmit = (e:any) => {
        e.preventDefault();
        if (step === 3) {
        // Handle form submission when all steps are completed
        console.log(formData);
        router.push('/success'); // Redirect to success page after form submission
        } else {
        // Proceed to the next step
        setStep(prevStep => prevStep + 1);
        }
    };

    const handleBack = () => {
        // Go back to the previous step
        setStep(prevStep => prevStep - 1);
    };
    
    return (
        <div className={`${styles.act_onboardContent} ${styles.act_onboardContent__steps} ${style.job_questions} position-relative`}>
            <div>
                {/* <h1>Step {step}</h1> */}
                {step === 1 && (
                    <form onSubmit={handleSubmit}>
                    <label>
                        Name:
                        <input type="text" name="name" value={formData.name} onChange={handleChange} />
                    </label>
                    <button type="submit">Next</button>
                    </form>
                )}
                {step === 2 && (
                    <form onSubmit={handleSubmit}>
                    <label>
                        Email:
                        <input type="email" name="email" value={formData.email} onChange={handleChange} />
                    </label>
                    <button type="button" onClick={handleBack}>Back</button>
                    <button type="submit">Next</button>
                    </form>
                )}
                {step === 3 && (
                    <form onSubmit={handleSubmit}>
                    <label>
                        Password:
                        <input type="password" name="password" value={formData.password} onChange={handleChange} />
                    </label>
                    <button type="button" onClick={handleBack}>Back</button>
                    <button type="submit">Submit</button>
                    </form>
                )}
            </div>
        </div>
    )
}

export default index