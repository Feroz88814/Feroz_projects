import React from 'react'
import styles from '../../../styles/pages/executives.module.scss'
import { Container, Row, Col, Button, Accordion } from 'react-bootstrap'

const FAQ = (props: any) => {
  const { joinText, faqTitle, faqSubText, faqs } = props
  console.log('raj', faqs)
  return (
    <div className={styles['join-early']}>
      <section className={styles.pioneer}>
        <Container>
          <Row className="gap-md-5 justify-content-between align-items-center">
            <Col md={7}>
              <h3 className="fs-40 fw-medium m-0 txt-fade">{joinText}</h3>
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
          <h3 className="fs-40 fw-medium">{faqTitle}</h3>
          <p className="fs-20 mb-5">{faqSubText}</p>
          {faqs.map((faq: any, index: number) => (
            <Accordion
              key={faq.id}
              defaultActiveKey="0"
              className={styles.contatc_accordion}
            >
              <Accordion.Item
                eventKey={String(index)}
                className={styles.accordion_item}
              >
                <Accordion.Header>{faq.title}</Accordion.Header>
                <Accordion.Body
                  className={`${styles.accordion_body} fs-18 txt-gray-60 fw-reg`}
                  dangerouslySetInnerHTML={{ __html: faq.answer }}
                />
              </Accordion.Item>
            </Accordion>
          ))}
        </Container>
      </section>
    </div>
  )
}

export default FAQ
