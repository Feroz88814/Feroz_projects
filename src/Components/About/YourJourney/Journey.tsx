import React, { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { Container } from 'react-bootstrap'
import Image from 'next/image'
import wave from '../../../../public/images/About/journey-wave.svg' 
import wave_sm from '../../../../public/images/About/journey-sm-wave.svg' 
import styles from "./journey.module.scss"

gsap.registerPlugin(ScrollTrigger)

function Journey() {

  // useEffect(() => {

  //   gsap.from('.gsp-journey-main .txt', {
  //     y: 50,
  //     opacity: 0,
  //     stagger: 0.3,
  //     delay: 1,
  //     duration: 1,
  //     ease: 'power4.out',
  //     scrollTrigger: {
  //       trigger: '.gsp-journey-main',
  //       start: 'top 80%',
  //     },
  //   })

  // }, [])

  return (
    <section className={`${styles.journey} gsp-journey-main`}>
      <div className=''>
        <Image className={`${styles.journey_wave} w-100 d-none d-md-block`} src={wave} alt="" />
        <Image className={`${styles.journey_wave} w-100 d-block d-md-none`} src={wave_sm} alt="" />
      </div>
      <Container>
        <h2 className='h2 act-textgradient--sec fw-medium col-xl-10'>
          <span className='txt d-block'>Your journey begins</span> 
          <span className='txt d-block'>with insights, start</span> 
          <span className='txt d-block'>exploring today.</span>
        </h2>
        <div className={styles.journey_cta}>
          <button className='act-btn act-btn-primary act-btn--sm'>For Executives</button>
          <button className='act-btn act-btn-primary act-btn--sm'>For Companies</button>
        </div>
      </Container>
    </section>
  )
}

export default Journey