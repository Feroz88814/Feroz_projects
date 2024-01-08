import React, { useEffect } from 'react'
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { Container } from 'react-bootstrap'
import Image from 'next/image'
import dashboardImg from '../../../../public/images/About/leader.svg'
import styles from "./leaders.module.scss"

function Leaders() {

    useEffect(() => {
        // GSAP animation
        gsap.from(".gsp-herocontent .txt", {
          opacity: 0,
          y: 80,
          stagger: 0.3,
          delay: 1,
          duration: 1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: ".gsp-herocontent",
            start: "top 80%", 
          },
        });
    
        
      }, []);
      
  return (
    <section className={`${styles.leaders} gsp-herocontent act-section100`}>
        <Container>
            <h2 className='h2 txt-primary fw-medium mb-4 offset-xl-1 col-xl-6'>Built by Senior Leaders for Senior Leaders</h2>
            <div className={styles.leader_grid}>
                <div className={styles.leader_card}>
                    <div className={styles.bg_shape}>
                        <Image className="w-100 h-auto" src={dashboardImg} alt="" />
                    </div>
                </div>
                <div>1</div>
                <div>1</div>
                <div>1</div>
            </div>
        </Container>
    </section>
  )
}

export default Leaders