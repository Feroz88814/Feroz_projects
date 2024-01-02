import React from 'react'
import styles from './Contact.module.scss'
import { Container } from 'react-bootstrap'
import * as Yup from 'yup';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import Select from 'react-dropdown-select';


function ContactUs() {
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
    
      const onSubmit = (values:any) => {
        console.log(values);
      };
      const options = [
        { value: 'option1', label: 'Option 1' },
        { value: 'option2', label: 'Option 2' },
        { value: 'option3', label: 'Option 3' },
      ];
    //   const options1 = [
    //     'one', 'two', 'three'
    //   ];
    //   const defaultOption = options1[0];
    return (
        <div>
            <div className={styles.emptyHeight}></div>
            <section className={styles.cantact_banner}>
                <Container>
                    <h1 className='h2 act-textgradient--sec'>Actualized knows you're looking for a quick response. We will respond soon.</h1>
                    <h2 className='h2 txt-primary fw-medium'>Reach out to us</h2>
                    <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onSubmit}>
                        <Form className="contact_form row">
                            <div className="form-floating form-group col-md-6">
                                <Field type="text" className="form-control act-border-gray fs-20" name="labelText" id="labelText" autocomplete="off" placeholder=" " />
                                <label htmlFor="floatingInput" className="form-label fs-20">Label text*</label>
                                <ErrorMessage name="labelText" component="div" />
                            </div>
                            <div className="form-floating form-group col-md-6">
                                <Field type="email" className="form-control act-border-gray fs-20" name="email" id="email" autocomplete="off" placeholder=" " />
                                <label htmlFor="floatingInput" className="form-label fs-20">Email Address</label>
                                <ErrorMessage name="email" component="div" />
                            </div>
                            <div className="form-floating form-group col-md-6">
                                <Field type="email" className="form-control act-border-gray fs-20" name="company" id="company" placeholder=" " />
                                <label htmlFor="floatingInput" className="form-label fs-20">Company</label>
                                <ErrorMessage name="company" component="div" />
                            </div>
                            <div className="form-floating form-group col-md-6">
                                <Field name="selectedOption"
                                    render={({ field, form }:any) => (
                                        <Select
                                            {...field}
                                            options={options}
                                            placeholder="Select an option"
                                            onChange={(selected:any) => form.setFieldValue('selectedOption', selected[0]?.value || '')} />
                                            // style={{
                                            //     border: `1px solid ${Form.touched.selectedOption && Form.errors.selectedOption ? 'red' : '#ccc'}`,
                                            //   }}
                                    )}
                                />
                                <ErrorMessage name="selectedOption" component="div" />
                                {/* <label htmlFor="floatingInput" className="form-label fs-20">I am looking for*</label> */}
                            </div>
                            <div className="form-group col-md-6">
                                <label htmlFor="floatingInput" className="form-label fs-20">Your message to us</label>
                                <Field as="textarea" className="form-control act-border-gray fs-20" name="message" id="message" placeholder="" />
                                <ErrorMessage name="message" component="div" />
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