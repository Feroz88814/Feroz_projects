import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import styles from './LeadershipHub/leadership.module.scss'
import { Row, Col, Container } from 'react-bootstrap'
import Image from 'next/image'
import brandLogo from '../../../public/images/svg/blueLogo.svg'

gsap.registerPlugin(ScrollTrigger)

const YourData= ({ heading, subText, className }: any) => {
  const logoRef = useRef(null)
  const textRef = useRef(null)

  useEffect(() => {
    if (logoRef.current && textRef.current) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: textRef.current,
          start: 'top 80%',
        },
      })

      // Set initial positions
      gsap.set(logoRef.current, {
        left: '50%',
        x: '-50%',
        top: '50%',
        y: '-50%',
        transformOrigin: 'center center',
        opacity: 1,
      })
      gsap.set([textRef.current, '.gsap-txt'], { opacity: 0, stagger: {
        amount: 0.3,
      },})
      gsap.set([textRef.current, '.gsap-list'], { opacity: 0, stagger: {
        amount: 0.3,
      }, })

      // Animate logo to move left after a delay
      tl.to(
        logoRef.current,
        {
          left: -40,
          top: 0,
          x: 0,
          y: 0,
          opacity: 0.1,
          duration: 1,
          ease: 'power2.inOut',
        },
        '+=1',
      )

      tl.to(
        [textRef.current, '.gsap-txt'],
        {
          opacity: 1,
          duration: 1,
          dealy: 1.2,
          ease: 'power2.inOut',
        },
        '-=0.2',
      )

      tl.to(
        [textRef.current, '.gsap-list'],
        {
          opacity: 1,
          duration: 1.,
          dealy: 1.8,
          ease: 'power4.inOut',
        },
        '-=0.2',
      )


      // Clear transform property at the end of the logo animation
      tl.eventCallback('onComplete', () => {
        gsap.set(logoRef.current, { clearProps: 'transform' })
      })
    }
  }, [])

  return (
    <section className={`act-section100 act-pos-rel ${className}`}>
      <div className={styles.overlayLogo} ref={logoRef}>
        <Image
          className={styles.overlayPanel_fig}
          src={brandLogo}
          alt="Image logo"
        />
      </div>
      <Container>
        <Row>
          <Col md={{ span: 11, offset: 1 }}>
            <div className={`${styles.act_grid2} py-2`} ref={textRef}>
              <h2
                className={`${styles.act_sectionheading} txt-blue-70 h1 mb-0 gsap-txt`}
                dangerouslySetInnerHTML={{ __html: heading }}
              />
              <div
                className={`${styles.act_contentlist} gsap-list txt-blue-70`}
                dangerouslySetInnerHTML={{ __html: subText }}
              />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default YourData
