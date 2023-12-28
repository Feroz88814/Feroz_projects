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
                    <form className={styles.contact_form}>
                        <div className="form-floating form-group">
                            <input type="email" className="form-control act-border-gray" name="" id="" placeholder=" " />
                            <label htmlFor="floatingInput" className="form-label fs-20">Label text*</label>
                        </div>
                        <div className="form-floating form-group">
                            <input type="email" className="form-control" name="" id="" placeholder=" " />
                            <label htmlFor="floatingInput" className="form-label">Email Address</label>
                        </div>
                        <div className="form-floating form-group">
                            <input type="email" className="form-control" name="" id="" placeholder=" " />
                            <label htmlFor="floatingInput" className="form-label">Company</label>
                        </div>
                        <button type="submit" className="btn btn-primary">Submit</button>
                    </form>
                </Container>
            </section>
        </div>
    )
}

export default ContactUs