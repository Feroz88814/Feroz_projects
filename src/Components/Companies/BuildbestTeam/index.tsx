import React, { useEffect } from 'react'
import { Row, Col, Container } from 'react-bootstrap'
import Link from 'next/link'
// import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import styles from './buildteam.module.scss'

gsap.registerPlugin(ScrollTrigger)

const BuildbestTeam = (props: any) => {
  const {
    heading,
    contentData,
    videoUrl,
    buttonURL = '/',
    buttonURL2 = '/',
    buttonText,
    buttonText2,
  } = props
  // const [openAccordionIndex, setOpenAccordionIndex] = useState<number | null>(null);

  // const toggleAccordion = (index: number) => {
  //   setOpenAccordionIndex(openAccordionIndex === index ? null : index);
  // };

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
    // gsap.from('.gsp-scrollanimate .textlines', {
    //   opacity: 0,
    //   y: 30,
    //   stagger: 0.3,
    //   delay: 1.4,
    //   duration: 1,
    //   ease: 'power4.out',
    //   scrollTrigger: {
    //     trigger: '.gsp-scrollanimate',
    //     start: 'top 80%', // Adjust the start position as needed
    //   },
    // })
    gsap.from('.gsap-row .blockcateg', {
      opacity: 0,
      y: 80,
      stagger: 0.3,
      duration: 1,
      delay: 1.6,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.gsap-row',
        start: 'top 80%', // Adjust the start position as needed
      },
    })
    gsap.from('.gsap-row .gsp-fig', {
      opacity: 0,
      x: -100,
      delay: 1.3,
      duration: 1.8,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.gsap-row',
        start: 'top 80%', // Adjust the start position as needed
      },
    })

    if (window.innerWidth >= 768) {
      // gsap.set('.photo:not(:first-child)', {
      //   clipPath: 'circle(0% at 0% 100%)',
      //   transformOrigin: '0% 100%',
      //   scale: 1.1,
      // })

      // const animation = gsap.to('.photo:not(:first-child)', {
      //   clipPath: 'circle(140% at 0% 100%)',
      //   duration: 1,
      //   scale: 1,
      //   stagger: 1,
      // })

      ScrollTrigger.create({
        trigger: '.gallery',
        start: 'top 20%',
        // end: '+=200%',
        end: 'bottom bottom',
        pin: '.right',
        // animation: animation,
        scrub: true,
        markers: false,
      })
    }
  }, [])

  return (
    <section className="act-section120 act-overflow">
      <Container>
        <Row>
          <Col lg={{ span: 11, offset: 1 }}>
            <h2
              className={`${styles.act_sectionheading} h2 mb-0 gsp-plainheading mb-md-4`}
              dangerouslySetInnerHTML={{ __html: heading }}
            />
            <Row className="flex-column-reverse flex-md-row mt-5 pt-md-3 gsap-row gap-4 gap-md-5">
              <Col md={5} className={`${styles.act_gridv} pe-md-0`}>
                {contentData.map((item: any) => (
                  <React.Fragment key={item.title}>
                    <div className={`${styles.act_gridv_item} blockcateg`}>
                      <h3 className="fs-40 fw-semibold act-textgradient--sec d-inline-block mb-2">
                        {item.heading}
                      </h3>
                      <p className={`${styles['act-builddescription']} fs-20`}>
                        {item.subText}
                      </p>
                    </div>
                  </React.Fragment>
                ))}
                <div className={`${styles['act-link-grid']} blockcateg`}>
                  {buttonText && (
                    <Link
                      href={buttonURL}
                      className="act-btn act-btn-primary act-btn--lg act-fitcnt"
                    >
                      {buttonText}
                    </Link>
                  )}
                  {buttonText2 && (
                    <Link
                      href={buttonURL2}
                      className="act-btn act-border act-border-pri-info act-fitcnt"
                    >
                      {buttonText2}
                    </Link>
                  )}
                </div>
              </Col>
              <Col md={6}>
                <div className="act-thumbnail-videowrap gsp-fig">
                  <video
                    className={`${styles['act_bannerFig']} act-thumbnailvideo act-imgfit gsp-link`}
                    loop
                    muted
                    autoPlay
                    preload="auto"
                    crossOrigin="anonymous"
                    playsInline
                    tabIndex={0}
                  >
                    <source src={videoUrl} type="video/mp4" />
                  </video>
                </div>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default BuildbestTeam
