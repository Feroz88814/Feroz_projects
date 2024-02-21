import React from 'react'
import styles from './Accordion.module.scss'
import { Col, Container } from 'react-bootstrap'
import Accordion from 'react-bootstrap/Accordion'

function Accordion1({ heading, faqaccordian }: any) {
    return (
      <div>
        <section className={`${styles.accordions} act-section100`}>
          <Container className={styles.conatct_container}>
            <Col xl={{ span: 11, offset: 1 }} className='pe-xl-5'>
              <h2 className='h2 mb-4 pb-3'>{heading}</h2>
              <Accordion defaultActiveKey="0" className={styles.accordion_ques}>
                {faqaccordian && Array.isArray(faqaccordian) && faqaccordian.map((item: any, index: any) => (
                  <Accordion.Item key={index} eventKey={index.toString()} className={styles.accordion_item}>
                    <Accordion.Header>{item.title}</Accordion.Header>
                    <Accordion.Body className={styles.accordion_body}>
                      <p className='fs-18 txt-gray-60 fw-reg'>{item.answer}</p>
                    </Accordion.Body>
                  </Accordion.Item>
                ))}
              </Accordion>
            </Col>
          </Container>
        </section>
      </div>
    );
  }
  
  export default Accordion1;
  
  
