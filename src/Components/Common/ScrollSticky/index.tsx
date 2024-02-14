// GalleryComponent.jsx
import React, { useEffect } from 'react'
import { Row, Col, Container } from 'react-bootstrap'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import Slide1 from '../../../../public/images/Companies/slide1.png'
import Slide2 from '../../../../public/images/Companies/slide2.png'
import styles from '../../Companies/BuildbestTeam/buildteam.module.scss'
// import styles from './scroll.module.scss';

gsap.registerPlugin(ScrollTrigger)

const GalleryComponent = () => {
  useEffect(() => {
    gsap.set('.photo:not(:first-child)', { opacity: 0, scale: .5 })

    const animation = gsap.to('.photo:not(:first-child)', {
      opacity: 1,
      scale: 1,
      duration: 1,
      stagger: 1,
    })

    ScrollTrigger.create({
      trigger: '.gallery',
      start: 'top top',
      end: 'bottom bottom',
      pin: '.right',
      animation: animation,
      scrub: true,
      markers: true,
    })
  }, [])

  return (
    <>
      <Container>
        <Row>
          <Col lg={{ span: 11, offset: 1 }}>
            <div className="gallery">
              <div className="left">
                <div className="detailsWrapper">
                  <div className="details">
                    <h3
                      className={`${styles.act_verticalScroll__cntItemheading} fs-40 fw-semibold`}
                    >
                      <span className="act-textgradient--sec textlines">
                        Real-time
                      </span>
                      <span className="act-textgradient--sec textlines">
                        Benchmarking
                      </span>
                    </h3>
                    <p
                      className={`${styles.act_verticalScroll__cntItem_des} textlines fs-20`}
                    >
                      Benchmark your team’s performance, price and demographics
                      against the market
                    </p>
                  </div>

                  <div className="details">
                    <h3
                      className={`${styles.act_verticalScroll__cntItemheading} fs-40 fw-semibold`}
                    >
                      <span className="act-textgradient--sec textlines">
                        The modern{' '}
                      </span>
                      <span className="act-textgradient--sec textlines">
                        way to hire
                      </span>
                    </h3>
                    <p
                      className={`${styles.act_verticalScroll__cntItem_des} textlines fs-20`}
                    >
                      Access the full market for the C-suite talent, based on
                      real performance and price data.
                    </p>
                  </div>

                  <div className="details">
                    <h3
                      className={`${styles.act_verticalScroll__cntItemheading} fs-40 fw-semibold`}
                    >
                      <span className="act-textgradient--sec textlines">
                        Create an ‘Always-ready’{' '}
                      </span>
                      <span className="act-textgradient--sec textlines">
                        Successor Bench
                      </span>
                    </h3>
                    <p
                      className={`${styles.act_verticalScroll__cntItem_des} textlines fs-20`}
                    >
                      Identify an engage with future C-suite talent in the
                      market. Build your brand.
                    </p>
                  </div>
                </div>
              </div>

              <div className="right">
                <div className="photos">
                  <div className="photo">
                    <Image
                      className="act-scroll-imgfit"
                      src={Slide1}
                      alt="Scroll figure"
                    />
                  </div>
                  <div className="photo green">
                    <Image
                      className="act-scroll-imgfit"
                      src={Slide2}
                      alt="Scroll figure"
                    />
                  </div>
                  <div className="photo">
                    <Image
                      className="act-scroll-imgfit"
                      src={Slide1}
                      alt="Scroll figure"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
      <div className="spacer"></div>
      <div className="spacer"></div>
      <div className="spacer"></div>
    </>
  )
}

export default GalleryComponent
