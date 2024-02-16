import React, { useEffect, useState } from 'react';
import { Row, Col, Container } from 'react-bootstrap';
import Link from 'next/link';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import styles from './buildteam.module.scss';

import dashboardImage from "../../../../public/images/Companies/scrollfig.webp";
import dashboardImage1 from '../../../../public/images/Companies/slide1.png'
import dashboardImage2 from '../../../../public/images/Companies/slide2.png'

// import Image from 'next/image'

gsap.registerPlugin(ScrollTrigger)

const BuildbestTeam = ({ heading, buttonText, buttonText2, contentData }: any) => {
  const [openAccordionIndex, setOpenAccordionIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenAccordionIndex(openAccordionIndex === index ? null : index);
  };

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
    if (window.innerWidth >= 768) {
    gsap.set('.photo:not(:first-child)', {clipPath: 'circle(0% at 0% 100%)',
    transformOrigin: '0% 100%',  scale: 1.1, })

    const animation = gsap.to('.photo:not(:first-child)', {
      clipPath: 'circle(140% at 0% 100%)',
      duration: 1,
      scale: 1,
      stagger: 1,
    })

    ScrollTrigger.create({
      trigger: '.gallery',
      start: 'top 20%',
      end: 'bottom bottom',
      pin: '.gallery-pin',
      animation: animation,
      scrub: true,
      markers: false,
    })
  }
  }, [])

  return (
    <section className="act-section120 act-overflow pb-0">
      <Container>
        <Row>
          <Col lg={{ span: 11, offset: 1 }}>
            <h2
              className={`${styles.act_sectionheading} h2 mb-0 gsp-plainheading mb-md-5`}
              dangerouslySetInnerHTML={{ __html: heading }}
            />
            <div className={`${styles.act_verticalScroll} gallery gsp-scrollanimate`}>
              <div className='gallery-pin'>
                {/* Left side content */}
              <div className="left">
                <div className="detailsWrapper">
                {contentData.map((item: any, index: number) => (
                    <div key={index} className={`${styles.act_verticalScroll__cntItem} details ${openAccordionIndex === index ? styles.mobileAccordionOpen : ''}`}>
                      <h3 className={`${styles.act_verticalScroll__cntItemheading} fs-40 fw-semibold`} onClick={() => toggleAccordion(index)}>
                        <span className='act-textgradient--sec textlines'>{item.title1}</span>
                        <span className='act-textgradient--sec textlines'>{item.title2}</span>
                      </h3>
                      <p className={`${styles.act_verticalScroll__cntItem_des} textlines fs-20`} >
                        {item.description}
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
                  ))}
                </div>
              </div>
                {/* Right side Image wrap */}
              <div className={`right gsp-fig ${openAccordionIndex === 1 ? styles.mobileAccordionOpen : ''}`}>
                    <div className="photos">
                        <div className="photo">
                            <Image height={305} width={524} className='act-imgfit' src={dashboardImage} alt="dashboard" />
                        </div>
                        <div className="photo">
                            <Image height={305} width={524} className='act-imgfit' src={dashboardImage1} alt="dashboard" />
                        </div>
                        <div className="photo">
                            <Image height={305} width={524} className='act-imgfit' src={dashboardImage2} alt="dashboard" />
                        </div>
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
