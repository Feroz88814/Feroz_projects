import React, { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import styles from './HomeDashboard.module.scss'
import { Tabs, Tab, Row, Col, Container } from 'react-bootstrap'
import Link from 'next/link'
import { CommonContext } from '../../Common/GlobalContext'
gsap.registerPlugin(ScrollTrigger)

const ActualizedDashboard = (props: any) => {
  const { heading, subText, videoUrl, tabs } = props
  useEffect(() => {
    // GSAP animation
    gsap.from('.gsp-heading31 .txt', {
      opacity: 0,
      y: 30,
      stagger: 0.3,
      delay: 0.6,
      duration: 1,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.gsp-heading31',
        start: 'top 60%', // Adjust the start position as needed
      },
    })

    gsap.from('.gsp-fig', {
      opacity: 0,
      x: 50,
      delay: 1,
      duration: 1,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.gsp-fig',
        start: 'top 80%', // Adjust the start position as needed
      },
    })

    gsap.from('.for-executives .onebyone', {
      opacity: 0,
      y: 50,
      stagger: 0.3,
      duration: 1,
      delay: 1.6,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.for-executives',
        start: 'top 80%',
      },
    })
  }, [])

  const { userLoggedIn, userDetails } = React.useContext(CommonContext)

  return (
    <section className={`${styles.main} text-center act-bg-pri act-section100`}>
      <Container className="gsp-heading31">
        <Row>
          <h2 className="h2 fw-medium text-white txt mw-75 mx-auto">
            {heading}
          </h2>
          <p className="fs-20 text-white act-lettrspace1 txt">{subText}</p>
        </Row>
        <Tabs className="actualize_tabs txt">
          <Tab eventKey="executive" title="Executives">
            <Row className="gap-3 gap-md-4 align-items-md-center">
              <Col md={6}>
                {/* <Image
                  className="w-100 h-auto gsp-fig"
                  src={dashboardImg}
                  alt=""
                /> */}
                <div className="act-thumbnail-videowrap gsp-fig">
                  <video
                    className={`${styles['act_bannerFig']} act-thumbnailvideo act-imgfit`}
                    loop
                    muted
                    autoPlay
                    preload="auto"
                    crossOrigin="anonymous"
                    playsInline
                    tabIndex={0}
                  >
                    <source
                      src={videoUrl(tabs.executives.image.url)}
                      type="video/mp4"
                    />
                  </video>
                </div>
              </Col>
              <Col
                md={5}
                className={`${styles['for-executives']} for-executives`}
              >
                <h3 className="fs-40 fw-semibold act-textgradient--sec d-inline-block mb-3 onebyone">
                  {tabs.executives.heading}
                </h3>
                <div
                  className="gsp-list onebyone"
                  dangerouslySetInnerHTML={{ __html: tabs.executives.content }}
                />
                <div
                  className={`${styles['act-btn_group']} mt-3 mt-md-4 onebyone`}
                >
                  {!userDetails?.company_id && (
                    <Link
                      href={
                        userLoggedIn
                          ? '/executive-dashboard/dashboard'
                          : tabs.executives.url
                      }
                      className="act-btn act-btn-default act-btn--lg act-btn-wauto"
                    >
                      {userLoggedIn ? 'My Dashboard' : tabs.executives.text_url}
                    </Link>
                  )}
                  <Link
                    href={tabs.executives.url_learn_more}
                    className="act-btn act-border act-border-white"
                  >
                    {tabs.executives.text_url_learn_more}
                  </Link>
                </div>
              </Col>
            </Row>
          </Tab>
          <Tab eventKey="companies" title="Companies">
            <Row className="gap-3 gap-md-4 align-items-md-center">
              <Col md={6}>
                <div className="act-thumbnail-videowrap gsp-fig">
                  <video
                    className={`${styles['act_bannerFig']} act-thumbnailvideo act-imgfit`}
                    loop
                    muted
                    autoPlay
                    preload="auto"
                    crossOrigin="anonymous"
                    playsInline
                    tabIndex={0}
                  >
                    <source
                      src={videoUrl(tabs.companies.image.url)}
                      type="video/mp4"
                    />
                  </video>
                </div>
              </Col>
              <Col md={5} className={`${styles.companies} px-md-0`}>
                <div
                  dangerouslySetInnerHTML={{ __html: tabs.companies.content }}
                />
                <div className={`${styles['act-btn_group']} mt-3 mt-md-4`}>
                  {!userDetails?.company_id && (
                    <Link
                      href={
                        userLoggedIn
                          ? '/executive-dashboard/dashboard'
                          : tabs.companies.url
                      }
                      className="act-btn act-btn-default act-btn--lg act-btn-wauto"
                    >
                      {userLoggedIn ? 'My Dashboard' : tabs.companies.text_url}
                    </Link>
                  )}
                  <Link
                    href={tabs.companies.url_learn_more}
                    className="act-btn act-border act-border-white"
                  >
                    {tabs.companies.text_url_learn_more}
                  </Link>
                </div>
              </Col>
            </Row>
          </Tab>
        </Tabs>
      </Container>
    </section>
  )
}

export default ActualizedDashboard
