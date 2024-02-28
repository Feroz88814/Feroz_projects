import React, { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { Col, Container } from 'react-bootstrap'
import Image from 'next/image'
import wave from '../../../../public/images/About/journey-wave.svg' 
import wave_sm from '../../../../public/images/About/journey-sm-wave.svg' 
import styles from "./journey.module.scss"
import Link from 'next/link'

gsap.registerPlugin(ScrollTrigger)

function Journey({ heading, buttonText, buttonTexttwo,url,urlTwo  }: any) {

  useEffect(() => {

    gsap.from('.gsp-journey-main span', {
      y: 50,
      opacity: 0,
      stagger: 0.3,
      delay: 1,
      duration: 1,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.gsp-journey-main',
        start: 'top 80%',
      },
    })
    gsap.from('.gsp-journey-main .lines', {
      y: 50,
      opacity: 0,
      stagger: 0.3,
      delay: 1.4,
      duration: 1,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.gsp-journey-main',
        start: 'top 60%',
      },
    })

  }, [])

  return (
    <section className={`${styles.journey} `}>
      <div className=''>
        <Image className={`${styles.journey_wave} w-100 d-none d-md-block`} src={wave} alt="" />
        <Image className={`${styles.journey_wave} w-100 d-block d-md-none`} src={wave_sm} alt="" />
      </div>
      <Container className='gsp-journey-main'>
        <Col xl={{ span: 11, offset: 1 }}>
          <h2 className={`${styles.gspTxt_gradient} h2 act-textgradient--sec fw-medium col-xl-10`} dangerouslySetInnerHTML={{ __html: heading }} />
          <div className={`${styles.journey_cta} lines`}>
            <Link href={url} className='act-btn act-btn-primary act-btn--sm'>{buttonText}</Link>
            <Link href={urlTwo} className='act-btn act-btn-primary act-btn--sm'>{buttonTexttwo}</Link>
          </div>
        </Col>
      </Container>
    </section>
  )
}

export default Journey