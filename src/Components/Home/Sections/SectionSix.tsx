import React from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import styles from './Sections.module.scss'

const SectionSix = () => {
  return (
    <section className="act-section100">
      <Container>
        <Row>
        <Col xl={9} lg={12} className="mx-auto text-center">
          <h2 className='h1 px-xl-5'> 
            Actualized 
            <span className='act-textgradient--pri'> is backed by </span>
            C-Suite Leaders.
          </h2>
          <button className='act-btn act-btn-primary'>
            Check Membership
          </button> 
        </Col>
        </Row>
      </Container>
    </section>
  )
}

export default SectionSix