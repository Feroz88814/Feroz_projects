import React, { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import styles from '../../../Components/Home/LeadershipHub/leadership.module.scss'
import { Row, Col, Container } from 'react-bootstrap'
import Image from 'next/image'
import Link from 'next/link'

import patterTop from '../../../../public/images/svg/Capaup.svg'
// import patterBottom from '../../../../public/images/svg/Capadown.svg'
import NewBadge from '../../../Salarycomparison/Common/NewBadge'

gsap.registerPlugin(ScrollTrigger)

const BenchmarkSalary = ({
  heading,
  subText,
  buttonText,
  buttonURL,
  imgPATH,
}: any) => {
  const formattedSubText = subText.replace(/(\.)(\s+This\s)/, '$1<br/><br/>$2')
  const [isVideo, setIsVideo] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

    useEffect(() => {
      // Check if the media is a video
      if (imgPATH && typeof imgPATH === 'string') {
        const videoExtensions = ['.webm', '.mp4', '.mov', '.avi', '.mkv']
        const isVideoFile = videoExtensions.some((ext) =>
          imgPATH.toLowerCase().includes(ext),
        )
        setIsVideo(isVideoFile)
      }
  
      gsap.from('.gsp-sheading', {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.gsp-sheading', start: 'top 85%' },
      })
  
      gsap.from('.gsp-spara', {
        opacity: 0,
        y: 50,
        duration: 1,
        delay: 0.3,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.gsp-spara', start: 'top 85%' },
      })
    }, [imgPATH])
  
  return (
    <section className="p-5 position-relative act-overflow">
      {/* Top pattern */}
      <div className={`${styles.act_pattern} ${styles.act_pattern_rightTop}`}>
        <Image src={patterTop} alt="pattern top" />
      </div>

      <Container>
        <Row className="align-items-center">
          <div className="mb-3 gap-2">
            <NewBadge />
            <h2
              className={`${styles.act_sectionheading} h2 gsp-sheading mb-0`}
              dangerouslySetInnerHTML={{ __html: heading }}
            />
          </div>
          <Col xl={6} lg={6} className="mb-4 mb-lg-0">
                  <div className="act-thumbnail-videowrap gsp-fig">
              {isVideo ? (
                <div className="position-relative">
                  <video
                    ref={videoRef}
                    muted
                    loop
                    playsInline
                    preload="auto"
                    className={`${styles['act_bannerFig']} act-thumbnailvideo act-imgfit`}
                    autoPlay
                  >
                    <source src={imgPATH} type="video/webm" />
                    <source
                      src={imgPATH.replace('.webm', '.mp4')}
                      type="video/mp4"
                    />
                    Your browser does not support the video tag.
                  </video>
                </div>
              ) : (
                <Image
                  src={imgPATH || '/images/fallback-comparison.jpg'}
                  alt="Comparison Preview"
                  width={526}
                  height={305}
                  className="img-fluid mt-3"
                  style={{
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  }}
                />
              )}
            </div>
          </Col>

          {/* Right column: text + button */}
          <Col xl={6} lg={6}>
            <div
              className={`${styles.act_contentlist} gsp-spara mb-2 fs-20 fw-medium`}
              dangerouslySetInnerHTML={{ __html: formattedSubText }}
            />

            {buttonText && (
              <Link
                href={buttonURL || '/'}
                className={`${styles.act_persBtn} act-btn act-border-pri-info bg-transparent`}
                onClick={(e) => {
                  if (
                    typeof window !== 'undefined' &&
                    window.location.hostname === 'actualized.ai'
                  ) {
                    e.preventDefault() // block navigation
                  }
                }}
                style={
                  typeof window !== 'undefined' &&
                  window.location.hostname === 'actualized.ai'
                    ? {
                        pointerEvents: 'none',
                        opacity: 0.5,
                        cursor: 'not-allowed',
                      }
                    : {}
                }
              >
                {buttonText}
              </Link>
            )}
          </Col>
        </Row>
      </Container>

      {/* Bottom pattern */}
      {/* <div className={`${styles.act_pattern} ${styles.act_pattern_bottomLeft}`}>
        <Image src={patterBottom} alt="pattern Down" />
      </div> */}
    </section>
  )
}

export default BenchmarkSalary
