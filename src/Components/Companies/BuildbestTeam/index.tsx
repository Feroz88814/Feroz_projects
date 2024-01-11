import React, { useEffect } from 'react';
import { Row, Col, Container } from 'react-bootstrap';
import Link from 'next/link';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import styles from './buildteam.module.scss';

import dashboardImage from "../../../../public/images/Companies/scrollfig.webp";

// import Image from 'next/image'

gsap.registerPlugin(ScrollTrigger)

const BuildbestTeam = ({ heading, buttonText, buttonText2 }: any) => {
  useEffect(() => {
    // GSAP animation
    gsap.from('.gsp-plainheading span', {
      opacity: 0,
      y: 80,
      stagger: 0.3,
      delay: 1,
      duration: 1,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.gsp-plainheading',
        start: 'top 80%', // Adjust the start position as needed
      },
    })
    gsap.from('.gsp-scrollanimate .textlines', {
      opacity: 0,
      y: 30,
      stagger: 0.3,
      delay: 1.4,
      duration: 1,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.gsp-scrollanimate',
        start: 'top 80%', // Adjust the start position as needed
      },
    })
    gsap.from('.gsp-scrollanimate .gsp-fig', {
      opacity: 0,
      x: 100,
      delay: 1.3,
      duration: 1,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.gsp-scrollanimate',
        start: 'top 80%', // Adjust the start position as needed
      },
    })
  }, [])

  return (
    <section className="act-section120 act-overflow">
      <Container>
        <Row>
          <Col lg={{ span: 11, offset: 1 }}>
            <h2
              className={`${styles.act_sectionheading} h2 mb-0 gsp-plainheading mb-md-5`}
              dangerouslySetInnerHTML={{ __html: heading }}
            />
            <div className={`${styles.act_verticalScroll} gsp-scrollanimate`}>
                {/* Left side content */}
              <div className={styles.act_verticalScroll__leftcnt}>
                <div className={styles.act_verticalScroll__leftcnt__innerwrap}>

                    {/* Content item1 */}
                  <div className={styles.act_verticalScroll__cntItem}>
                    <h3 className={`${styles.act_verticalScroll__cntItemheading} fs-40 fw-semibold`}>
                      <span className='act-textgradient--sec textlines'>Real-time</span>
                      <span className='act-textgradient--sec textlines'>Benchmarking</span>
                    </h3>
                    <p className={`${styles.act_verticalScroll__cntItem_des} textlines fs-20`} >
                      Benchmark your team’s performance, price and demographics
                      against the market
                    </p>
                    <div className={`${styles.act_btngroup} textlines`}>
                      <Link href="/" className="act-btn act-btn-auto act-btn-primary gsp-link">
                        {buttonText}
                      </Link>
                      <Link href="/" className="act-btn act-border act-border-pri-info act-btn-auto gsp-link">
                        {buttonText2}
                      </Link>
                    </div>
                  </div>
                     {/* Content item1 end */}
                </div>
              </div>
                {/* Right side Image wrap */}
              <div className={`${styles.act_verticalScroll__rightImgwrap} gsp-fig`}>
                    <div className={styles.act_verticalScroll__figinfo}>
                        <div className={styles.act_verticalScroll_imgItem}>
                            <Image height={305} width={524} className='act-imgfit' src={dashboardImage} alt="dashboard" />
                        </div>
                    </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default BuildbestTeam
