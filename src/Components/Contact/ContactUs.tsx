import React, { useState } from 'react'
import styles from './Contact.module.scss'
import { Container } from 'react-bootstrap'
import * as Yup from 'yup';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import Select from 'react-dropdown-select';
import axios from 'axios';

function ContactUs({ data, error, heading, faqheading }: any) {
    console.log('raj', data, error)
    const initialValues = {
        labelText: '',
        email: '',
        company: '',
        message: '',
        selectedOption: '',
    };
    
    const validationSchema = Yup.object({
        labelText: Yup.string().required('Enter label text'),
        email: Yup.string().matches(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}$/, 'Invalid email address').required(' Enter your email address'),
        company: Yup.string().required('Enter your company'),
        message: Yup.string().required('Enter your message'),
        selectedOption: Yup.string().required('Select an option'),
    });
    

    const onSubmit = (values: any) => {
        console.log(values)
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

    }
    const options = [
        { value: 'option1', label: 'Option 1' },
        { value: 'option2', label: 'Option 2' },
        { value: 'option3', label: 'Option 3' },
    ];

    const [selectedOption, setSelectedOption] = useState('');
    const [isFocused, setIsFocused] = useState(false);
      
    const handleFocus = () => {
        setIsFocused(true);
    };
    
    const handleBlur = () => {
        selectedOption.length===0 && setIsFocused(false);
    };

    return (
        <div>
            <div className={styles.emptyHeight}></div>
            <section className={styles.cantact_banner}>
                <Container className={styles.conatct_container}>
                    <h1 className='h2 act-textgradient--sec'>{heading}</h1>
                    <h2 className='h2 txt-primary fw-medium'>{faqheading}</h2>
                    <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onSubmit}>
                        <Form className="contact_form row">
                            <div className="form-floating form-group col-md-6">
                                <Field type="text" className="form-control act-border-gray fs-20" name="labelText" id="labelText" autocomplete="off" placeholder=" " />
                                <label htmlFor="floatingInput" className="form-label fs-20">Label text*</label>
                                <ErrorMessage className='error' name="labelText" component="div" />
                            </div>
                            <div className="form-floating form-group col-md-6">
                                <Field type="email" className="form-control act-border-gray fs-20" name="email" id="email" autocomplete="off" placeholder=" " />
                                <label htmlFor="floatingInput" className="form-label fs-20">Email Address</label>
                                <ErrorMessage className='error' name="email" component="div" />
                            </div>
                            <div className="form-floating form-group col-md-6">
                                <Field type="text" className="form-control act-border-gray fs-20" name="company" id="company" placeholder=" " />
                                <label htmlFor="floatingInput" className="form-label fs-20">Company</label>
                                <ErrorMessage className='error' name="company" component="div" />
                            </div>
                            <div className={`floating-label-select ${isFocused || selectedOption ? 'active' : ''} form-group col-md-6`} >
                                <Field name="selectedOption"
                                    render={({ field, form }:any) => (
                                        <Select
                                            {...field}
                                            options={options}
                                            values={[selectedOption]}
                                            placeholder=" "
                                            onChange={(selected:any) =>{ form.setFieldValue('selectedOption', selected[0]?.value || '');setSelectedOption(selected[0]?.value || '')}} 
                                            onDropdownOpen={()=>handleFocus()}
                                            onDropdownClose={()=>handleBlur()}
                                        />
                                    )}
                                />
                                <ErrorMessage className='error' name="selectedOption" component="div" />
                                <label htmlFor="floatingInput" className="fs-20 label">I am looking for*</label>
                            </div>
                            <div className="form-group col-md-6">
                                <label htmlFor="floatingInput" className="form-label fs-20">Your message to us</label>
                                <Field as="textarea" className="form-control act-border-gray fs-20" name="message" id="message" placeholder="" />
                                <ErrorMessage className='error' name="message" component="div" />
                            </div>
                            <div className='col-md-12'>
                                <button type="submit" className="act-btn act-btn-primary act-btn--sm">Submit</button>
                            </div>
                        </Form>
                    </Formik>
                </Container>

            </section>
        </div>
    )
                                    
}

export default ContactUs



