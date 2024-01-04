import React from 'react'
import styles from './Accordion.module.scss'
import { Container } from 'react-bootstrap'
import Accordion from 'react-bootstrap/Accordion'

function Accordion1() {
  return (
    <div>
      <section className={styles.accordions}>
        <Container>
          <div className='offset-xl-1'>
            <h2 className="h2 mb-4 pb-3">
              Your questions are very welcome. See if we have already addressed
              your question.
            </h2>

            <Accordion defaultActiveKey="0" className={styles.accordion_ques}>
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
          </div>
        </Container>
      </section>
    </div>
  )
}

export default Accordion1
