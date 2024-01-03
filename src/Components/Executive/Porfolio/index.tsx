import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import Image from 'next/image'
import dashboardImg from '../../../../public/images/Home/dashboardImg.png'
import styles from '../../../styles/pages/executives.module.scss'
const BuildPortfolio = (props: any) => {
  const { heading, subHeading, sideMenu } = props
  return (
    <Container className={styles.portfolio}>
      <h2 className="h2 fw-medium txt-primary">{heading}</h2>
      <p className="act-lettrspace1 fs-20">{subHeading}</p>
      <Row className="gap-4 gap-md-5 flex-column-reverse flex-md-row">
        <Col md={5}>
          {sideMenu.map((item: any) => (
            <React.Fragment key={item.title}>
              <span className={styles.higlight_span}>{item.title}</span>
              <h3 className="fs-40 fw-semibold act-textgradient--sec d-inline-block mb-2">
                {item.heading}
              </h3>
              <p className={styles.description}>
                {item.subText}
              </p>
            </React.Fragment>
          ))}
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
