import React, { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import styles from './leadership.module.scss'
import { Row, Col, Container } from 'react-bootstrap'
import Image from 'next/image'

import patterTop from '../../../../public/images/svg/Capaup.svg'
import patterBottom from '../../../../public/images/svg/Capadown.svg'

gsap.registerPlugin(ScrollTrigger)

const LeadershipHub = ({ heading, subText }: any) => {
  useEffect(() => {
    // GSAP animation
    gsap.from('.gsp-sheading span', {
      opacity: 0,
      y: 80,
      stagger: 0.3,
      delay: 1,
      duration: 1,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.gsp-sheading',
        start: 'top 80%', // Adjust the start position as needed
      },
    })

    gsap.from('.gsp-spara p', {
      opacity: 0,
      y: 80,
      stagger: 0.3,
      duration: 1,
      delay: 1.4,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.gsp-spara',
        start: 'top 80%', // Adjust the start position as needed
      },
    })
  }, [])

  return (
    <section className="act-bgradial act-section120 act-overflow">
      <div className={`${styles.act_pattern} ${styles.act_pattern_rightTop}`}>
        <Image src={patterTop} alt="pattern top" />
      </div>
      <Container>
        <Row>
          {/* <Col xl={{ span: 12 }}> */}
          {/* <div className={styles.act_grid2}> */}
          <Col xl={7}>
            <h2
              className={`${styles.act_sectionheading} h2 mb-3 mb-xl-0 gsp-sheading`}
              dangerouslySetInnerHTML={{ __html: heading }}
            />
          </Col>
          <Col xl={5}>
            <div
              className={`${styles.act_contentlist} gsp-spara`}
              dangerouslySetInnerHTML={{ __html: subText }}
            />
          </Col>

          {/* </div> */}
          {/* </Col> */}
        </Row>
      </Container>
      <div className={`${styles.act_pattern} ${styles.act_pattern_bottomLeft}`}>
        <Image src={patterBottom} alt="pattern Down" />
      </div>
    </section>
  )
}

export default LeadershipHub
