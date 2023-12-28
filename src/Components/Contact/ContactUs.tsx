import React from 'react'
import styles from './Contact.module.scss'
import { Container } from 'react-bootstrap'

function ContactUs() {
    return (
        <div>
            <div className={styles.emptyHeight}></div>
            <section className={styles.cantact_banner}>
                <Container>
                    <h1 className='h2 act-textgradient--sec'>Actualized knows you're looking for a quick response. We will respond soon.</h1>
                    <form className="contact_form row">
                        <div className="form-floating form-group col-md-6">
                            <input type="email" className="form-control act-border-gray fs-20" name="" id="" placeholder=" " />
                            <label htmlFor="floatingInput" className="form-label fs-20">Label text*</label>
                        </div>
                        <div className="form-floating form-group col-md-6">
                            <input type="email" className="form-control act-border-gray fs-20" name="" id="" placeholder=" " />
                            <label htmlFor="floatingInput" className="form-label fs-20">Email Address</label>
                        </div>
                        <div className="form-floating form-group col-md-6">
                            <input type="email" className="form-control act-border-gray fs-20" name="" id="" placeholder=" " />
                            <label htmlFor="floatingInput" className="form-label fs-20">Company</label>
                        </div>
                        <div className="form-floating form-group col-md-6">
                            <input type="email" className="form-control act-border-gray fs-20" name="" id="" placeholder=" " />
                            <label htmlFor="floatingInput" className="form-label fs-20">Company</label>
                        </div>
                        <div className="form-group col-md-6">
                            <label htmlFor="floatingInput" className="form-label fs-20">Your message to us</label>
                            <textarea className="form-control act-border-gray fs-20" placeholder="" name="" id=""></textarea>
                        </div>
                        <div className='col-md-12'>
                            <button type="submit" className="act-btn act-btn-primary act-btn--sm">Submit</button>
                        </div>
                    </form>
                </Container>
            </section>
        </div>
    )
}

export default ContactUs