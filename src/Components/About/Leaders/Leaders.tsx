import React, { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { Container } from 'react-bootstrap'
import Image from 'next/image'
import dashboardImg from '../../../../public/images/About/leader.svg'
import linkedin from '../../../../public/images/About/linkedin.svg'
import styles from "./leaders.module.scss"

gsap.registerPlugin(ScrollTrigger)

function Leaders() {

  useEffect(() => {

    gsap.from('.gsp-main .txt', {
      y: 50,
      opacity: 0,
      stagger: 0.3,
      delay: 1,
      duration: 1,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.gsp-main',
        start: 'top 80%', // Adjust the start position as needed
      },
    })

    // GSAP animation
    gsap.from('.gsp-team-wrap .gsp-team', {
      opacity: 0,
      stagger: 0.3,
      delay: 1,
      duration: 1,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.gsp-team-wrap',
        start: 'top 80%', // Adjust the start position as needed
      },
    })

  }, [])

  return (
    <section className={`${styles.leaders} act-section100 gsp-main`}>
        <Container>
            <h2 className='h2 txt-primary fw-medium mb-4 pb-md-0 pb-3 offset-xl-1 col-xl-6 '><span className='txt d-block'>Built by Senior Leaders</span> <span className='txt d-block'>for Senior Leaders</span></h2>
            <div className={`${styles.leader_grid} gsp-team-wrap`}>
                <div className={`${styles.leader_card} gsp-team`}>
                    <div className={styles.bg_shape}>
                        <Image className="w-100 h-auto" src={dashboardImg} alt="" />
                    </div>
                    <div className={`${styles.leader_card_body}`}>
                      <div className='d-flex justify-content-between'>
                        <div>
                          <p className='fs-20 fw-medium'>Nalin Miglani</p>
                          <p className='fs-16 fw-reg mt-1'>MD & CEO</p>
                        </div>
                        <div>
                          <Image className="w-100 h-auto" src={linkedin} alt="" />
                        </div>
                        
                      </div>
                    </div>
                </div>
                <div className={`${styles.leader_card} gsp-team`}>
                    <div className={styles.bg_shape}>
                        <Image className="w-100 h-auto" src={dashboardImg} alt="" />
                    </div>
                    <div className={`${styles.leader_card_body}`}>
                      <div className='d-flex justify-content-between'>
                        <div>
                          <p className='fs-20 fw-medium'>Nalin Miglani</p>
                          <p className='fs-16 fw-reg mt-1'>MD & CEO</p>
                        </div>
                        <div>
                          <Image className="w-100 h-auto" src={linkedin} alt="" />
                        </div>
                        
                      </div>
                    </div>
                </div>
                <div className={`${styles.leader_card} gsp-team`}>
                    <div className={styles.bg_shape}>
                        <Image className="w-100 h-auto" src={dashboardImg} alt="" />
                    </div>
                    <div className={`${styles.leader_card_body}`}>
                      <div className='d-flex justify-content-between'>
                        <div>
                          <p className='fs-20 fw-medium'>Nalin Miglani</p>
                          <p className='fs-16 fw-reg mt-1'>MD & CEO</p>
                        </div>
                        <div>
                          <Image className="w-100 h-auto" src={linkedin} alt="" />
                        </div>
                        
                      </div>
                    </div>
                </div>
                <div className={`${styles.leader_card} gsp-team`}>
                    <div className={styles.bg_shape}>
                        <Image className="w-100 h-auto" src={dashboardImg} alt="" />
                    </div>
                    <div className={`${styles.leader_card_body}`}>
                      <div className='d-flex justify-content-between'>
                        <div>
                          <p className='fs-20 fw-medium'>Nalin Miglani</p>
                          <p className='fs-16 fw-reg mt-1'>MD & CEO</p>
                        </div>
                        <div>
                          <Image className="w-100 h-auto" src={linkedin} alt="" />
                        </div>
                      </div>
                    </div>
                </div>
            </div>
        </Container>
    </section>
  )
}

export default Leaders