import React, { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import styles from '../LinearHeading/linearheading.module.scss'
import { Row, Col, Container } from 'react-bootstrap'
import Image from 'next/image'

import patterTop from '../../../public/images/svg/Capaup.svg'
import patterBottom from '../../../public/images/svg/Capadown.svg'

gsap.registerPlugin(ScrollTrigger)

const LinearHeading = ({ heading, subText }: any) => {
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
    <section
      className={`${styles.act_head_section} act-bgradial act-overflow p-5 rounded-1`}
    >
      <div className={`${styles.act_pattern} ${styles.act_pattern_rightTop}`}>
        <Image src={patterTop} alt="pattern top" />
      </div>
      <div className="text-center">
        <h4>{heading}</h4>
        <p className='text-secondary fw-medium'>{subText}</p>
      </div>
      <div className={`${styles.act_pattern} ${styles.act_pattern_bottomLeft}`}>
        <Image src={patterBottom} alt="pattern Down" />
      </div>
    </section>
  )
}

export default LinearHeading
