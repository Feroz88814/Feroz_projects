import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import Image from 'next/image'
import dashboardImg from '../../../../public/images/Home/dashboardImg.png'
import styles from '../../../styles/pages/executives.module.scss'
const BuildPortfolio = () => {
  return (
    <Container className={styles.portfolio}>
      <h2 className="h2 fw-medium txt-primary">Build your portfolio today</h2>
      <p className="act-lettrspace1 fs-20">
      “Most of the net worth of an executive is created during the C-Suite stage of their career.”
      </p>
      <Row className="gap-4 gap-md-5 flex-column-reverse flex-md-row">
        <Col md={5}>
          <span className={styles.higlight_span}>JOBS HUB</span>
          <h3 className="fs-40 fw-semibold act-textgradient--sec d-inline-block mb-2">
            Discover Opportunities
          </h3>
          <p className='fs-20 txt-gray fw-medium'><span className='d-block'>Actualized works for you.</span>Explore the market in a modern way.</p>
          <button className="act-btn act-btn-primary act-btn--lg">
            Build Your Portfolio
          </button>
        </Col>
        <Col md={6}>
          <Image className="w-100 h-auto" src={dashboardImg} alt="" />
        </Col>
      </Row>
    </Container>
  )
}

export default BuildPortfolio
