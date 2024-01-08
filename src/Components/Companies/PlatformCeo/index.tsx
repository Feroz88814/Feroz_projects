import React, { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import styles from '../../Home/LeadershipHub/leadership.module.scss'
import { Row, Col, Container } from 'react-bootstrap'
import Image from 'next/image'
import patterTop from '../../../../public/images/svg/Capaup.svg'
import patterBottom from '../../../../public/images/svg/Capadown.svg'

gsap.registerPlugin(ScrollTrigger)

const PlatformCeo = ({ heading, subText }: any) => {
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

  const act_cntPadding = {
    paddingRight: '145px',
  };

  return (
    <section className="act-bgradial act-section120 act-overflow">
      <div className={`${styles.act_pattern} ${styles.act_pattern_rightTop}`}>
        <Image src={patterTop} alt="pattern top" />
      </div>
      <Container>
        <Row>
          <Col xl={{ span: 11, offset: 1 }}>
            <div className={styles.act_grid2}>
              <h2
                className={`${styles.act_sectionheading} h2 mb-0 gsp-sheading`}
                dangerouslySetInnerHTML={{ __html: heading }}
              />
              <div
                className={`${styles.act_contentlist} gsp-spara`}
                style={act_cntPadding}
                dangerouslySetInnerHTML={{ __html: subText }}
              />
            </div>
          </Col>
        </Row>
      </Container>
      <div className={`${styles.act_pattern} ${styles.act_pattern_bottomLeft}`}>
        <Image src={patterBottom} alt="pattern Down" />
      </div>
    </section>
  )
}

export default PlatformCeo

