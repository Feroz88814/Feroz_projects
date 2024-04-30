import React, { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { Container, Row, Col } from 'react-bootstrap'
// import Image from 'next/image'
// import dashboardImg from '../../../../public/images/Home/dashboardImg.png'
import styles from '../../../styles/pages/executives.module.scss'
import Link from 'next/link'

gsap.registerPlugin(ScrollTrigger)

const BuildPortfolio = (props: any) => {
  const { heading, sideMenu, videoUrl, buttonText, buttonURL } = props

  useEffect(() => {
    // GSAP animation
    gsap.from('.gsp-herocontent .txt', {
      opacity: 0,
      y: 80,
      stagger: 0.3,
      delay: 1,
      duration: 1,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.gsp-herocontent',
        start: 'top 90%', // Adjust the start position as needed
      },
    })

    gsap.from('.gsap-row .blockcateg', {
      opacity: 0,
      y: 80,
      stagger: 0.3,
      duration: 1,
      delay: 1.6,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.gsap-row',
        start: 'top 80%', // Adjust the start position as needed
      },
    })

    gsap.from('.gsap-row .gsp-fig', {
      opacity: 0,
      x: -80,
      duration: 1,
      delay: 1.6,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.gsap-row',
        start: 'top 80%', // Adjust the start position as needed
      },
    })
  }, [])

  return (
    <Container className={`${styles.portfolio} gsp-herocontent`}>
      {/* <p className="act-lettrspace1 fs-20 txt">{subHeading}</p> */}
      <Row className="gap-4 gap-md-5 flex-column-reverse flex-md-row gsap-row">
        <Col lg={{ span: 11, offset: 1 }}>
          <h2 className="h2 fw-medium txt-primary txt mb-4 mb-md-5 pb-md-2">
            {heading}
          </h2>
          <Row>
            <Col md={5} className={styles.act_gridv}>
              {sideMenu.map((item: any) => (
                <React.Fragment key={item.title}>
                  <div className={`${styles.act_gridv_item} blockcateg`}>
                    <span
                      className={`${styles.higlight_span} fs-16 text-uppercase fw-semibold`}
                    >
                      {item.title}
                    </span>
                    <h3 className="fs-40 fw-semibold act-textgradient--sec d-inline-block mb-2">
                      {item.heading}
                    </h3>
                    <p className={styles.description}>{item.subText}</p>
                  </div>
                </React.Fragment>
              ))}
              {buttonText && (
                <Link
                  style={{ width: 'fit-content' }}
                  href={buttonURL}
                  className="act-btn act-btn-primary act-btn--lg blockcateg"
                >
                  {buttonText}
                </Link>
              )}
            </Col>
            <Col md={6}>
              {/* <Image className="w-100 h-auto" src={dashboardImg} alt="" /> */}
              <div className="act-thumbnail-videowrap gsp-fig">
                <video
                  className={`${styles['act_bannerFig']} act-thumbnailvideo act-imgfit`}
                  loop
                  muted
                  autoPlay
                  preload="auto"
                  crossOrigin="anonymous"
                  playsInline
                  tabIndex={0}
                >
                  <source src={videoUrl} type="video/mp4" />
                </video>
              </div>
            </Col>
          </Row>
        </Col>
      </Row>
    </Container>
  )
}

export default BuildPortfolio
