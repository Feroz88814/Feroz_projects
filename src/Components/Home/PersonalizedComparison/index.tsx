import React, { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import styles from '../../../Components/Home/LeadershipHub/leadership.module.scss'
import { Row, Col, Container } from 'react-bootstrap'
import Image from 'next/image'
import Link from 'next/link'

import patterTop from '../../../../public/images/svg/Capaup.svg'
import patterBottom from '../../../../public/images/svg/Capadown.svg'
import NewBadge from '../../../Salarycomparison/Common/NewBadge'

gsap.registerPlugin(ScrollTrigger)

const PersonalizedComparison = ({
  heading,
  subText,
  buttonText,
  buttonURL,
  imgPATH,
}: any) => {
  useEffect(() => {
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
  }, [])

  return (
    <section className="act-bgradial p-5 act-overflow">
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
            <Image
              src={imgPATH}
              alt="Comparison Preview"
              width={526}
              height={305}
              className="img-fluid mt-3"
            />
          </Col>

          {/* Right column: text + button */}
          <Col xl={6} lg={6}>
            <div
              className={`${styles.act_contentlist} gsp-spara mb-4`}
              dangerouslySetInnerHTML={{ __html: subText }}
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
                    e.preventDefault() 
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
      <div className={`${styles.act_pattern} ${styles.act_pattern_bottomLeft}`}>
        <Image src={patterBottom} alt="pattern Down" />
      </div>
    </section>
  )
}

export default PersonalizedComparison
