import React from 'react'
import styles from '../../../styles/pages/executives.module.scss'
import { Container, Row, Col, Button, Accordion } from 'react-bootstrap'

const FAQ = () => {
  return (
    <div className={styles['join-early']}>
      <section className={styles.pioneer}>
        <Container>
          <Row className="gap-md-5 justify-content-between align-items-center">
            <Col md={7}>
              <h3 className="fs-40 fw-medium m-0 txt-fade">
                Join Early. Secure pioneer status for free until 27 Dec 2023
              </h3>
            </Col>
            <Col md={3}>
              <Button className="act-btn act-btn--default act-btn--sm btn btn-grey mt-5">
                Join Now
              </Button>
            </Col>
          </Row>
        </Container>
      </section>
      <section className={styles.custom_accordion}>
        <Container>
          <h3 className="fs-40 fw-medium">We’re sure you have questions</h3>
          <p className="fs-20">Your questions answered in FAQ’s</p>
          <Accordion defaultActiveKey="0" className={styles.contatc_accordion}>
            <Accordion.Item eventKey="0" className={styles.accordion_item}>
              <Accordion.Header>
                How much does your subscription cost?
              </Accordion.Header>
              <Accordion.Body className={styles.accordion_body}>
                <p className="fs-18 txt-gray-60 fw-reg">
                  There are numerous options available. More information about
                  our package options can be found here.
                </p>
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="1" className={styles.accordion_item}>
              <Accordion.Header>How do I get an invite?</Accordion.Header>
              <Accordion.Body className={styles.accordion_body}>
                <p className="fs-18 txt-gray-60 fw-reg">
                  There are numerous options available. More information about
                  our package options can be found here.
                </p>
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="2" className={styles.accordion_item}>
              <Accordion.Header>
                What other services do we get other than the dashboard?
              </Accordion.Header>
              <Accordion.Body className={styles.accordion_body}>
                <p className="fs-18 txt-gray-60 fw-reg">
                  There are numerous options available. More information about
                  our package options can be found here.
                </p>
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </Container>
      </section>
    </div>
  )
}

export default FAQ
