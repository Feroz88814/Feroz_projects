import React, { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import styles from '../../../styles/pages/executives.module.scss'
import { Container, Row, Col, Accordion } from 'react-bootstrap'
import Link from 'next/link'
import { CommonContext } from '../../Common/GlobalContext'

gsap.registerPlugin(ScrollTrigger) // Register ScrollTrigger

const FAQ = (props: any) => {
  const { joinText, faqTitle, faqSubText, faqs } = props
  const { userLoggedIn } = React.useContext(CommonContext)

  useEffect(() => {
    // Animate background expansion with ScrollTrigger
    gsap.from('.join-early .act-bggradient', {
      width: 0.5,
      opacity: 0,
      delay: 1,
      duration: 1.4,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.join-early',
        start: 'top 80%', // Adjust the start position as needed
      },
    })
    gsap.from('.join-early .text', {
      y: -20,
      opacity: 0,
      duration: 1,
      delay: 1.6,
      ease: 'power2.out',
      stagger: 0.3,
      scrollTrigger: {
        trigger: '.join-early',
        start: 'top 80%', // Adjust the start position as needed
      },
    })

    gsap.from('.gsp-accord .titles', {
      y: -50,
      opacity: 0,
      duration: 1,
      delay: 1.4,
      ease: 'power2.out',
      stagger: 0.3,
      scrollTrigger: {
        trigger: '.gsp-accord',
        start: 'top 80%', // Adjust the start position as needed
      },
    })
    gsap.from('.gsp-accord .panels', {
      opacity: 0,
      duration: 1,
      delay: 1.8,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.gsp-accord',
        start: 'top 60%', // Adjust the start position as needed
      },
    })

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <div className={`${styles['join-early']} act-overflow mt-md-3`}>
      {joinText && (
        <section className={`${styles.pioneer} join-early`}>
          <div
            className={`${styles.act_bgexpandGradient} act-bggradient`}
          ></div>
          <Container>
            <Row className="gap-md-5 justify-content-between align-items-center gsap-row">
              <Col md={7} lg={9}>
                <h3
                  className={`${styles.mobiletext_block} h2 fw-medium m-0 txt-fade text`}
                  dangerouslySetInnerHTML={{ __html: joinText.title }}
                />
              </Col>
              {!userLoggedIn && (
                <Col md={3} lg={2}>
                  <Link
                    href={joinText.btnUrl}
                    className="act-btn act-btn--default act-btn--sm btn btn-grey mt-5 text"
                  >
                    {joinText.btnText}
                  </Link>
                </Col>
              )}
            </Row>
          </Container>
        </section>
      )}
      <section id='your-questions' className={`${styles.custom_accordion} gsp-accord`}>
        <Container>
          <h3 className="h2 fw-medium titles">{faqTitle}</h3>
          <p className="fs-20 mb-3 mb-md-4 titles">{faqSubText}</p>
          {faqs.map((faq: any, index: number) => (
            <Accordion
              key={faq.id}
              defaultActiveKey="0"
              className={`${styles.contatc_accordion} panels`}
            >
              <Accordion.Item
                eventKey={String(index)}
                className={styles.accordion_item}
              >
                <Accordion.Header>{faq.title}</Accordion.Header>
                <Accordion.Body
                  className={`${styles.accordion_body} fs-18 txt-gray-60 fw-reg`}
                  dangerouslySetInnerHTML={{ __html: faq.answer }}
                />
              </Accordion.Item>
            </Accordion>
          ))}
        </Container>
      </section>
    </div>
  )
}

export default FAQ
