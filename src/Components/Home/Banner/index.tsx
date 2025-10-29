import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import ScrollTrigger from 'gsap/dist/ScrollTrigger'
import styles from './Banner.module.scss'
import gradientStyle from '../../../Salarycomparison/Common/NewBadge/NewBadge.module.scss'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/router'
import Poster from '../../../../public/images/Banners/homebanner.webp'
import { CommonContext } from '../../Common/GlobalContext'
import NewBadge from '../../../Salarycomparison/Common/NewBadge'
import { clearSalary } from '../../../stores/slices/salarySlice'
import { useDispatch } from 'react-redux'

interface BannerProps {
  videoUrl?: string
  imgUrl?: any
  bannerText: string
  bannerDescription?: string
  buttonText?: string
  buttonText2?: string
  Bannervideo?: boolean
  buttonURL?: string
  buttonURL2?: string
  comparisonButton?: string
  comparisonURL?: string
}

// gsap.registerPlugin(ScrollTrigger);

const Banner: React.FC<BannerProps> = ({
  videoUrl,
  imgUrl,
  bannerText,
  bannerDescription,
  buttonText,
  buttonText2,
  Bannervideo,
  buttonURL,
  buttonURL2,
  comparisonButton,
  comparisonURL,
}) => {
  const textRef = useRef<HTMLDivElement>(null)
  const { userLoggedIn } = React.useContext(CommonContext)
  const dispatch = useDispatch()
    const handleComparisonClick = () => {
    dispatch(clearSalary()) // Clear salary data

  }
  useEffect(() => {
    if (textRef.current) {
      gsap.registerPlugin(ScrollTrigger)

      const elementsToAnimate = [
        {
          selector: '.textmask span',
          initialProperties: { opacity: 1, y: 0 },
          animation: {
            y: 100,
            ease: 'power4.out',
            opacity: 0,
            duration: 1.8, // Add the duration property
            delay: 0.6,
            skewY: 2,
            stagger: {
              amount: 0.2,
            },
          },
          scrollTrigger: {
            trigger: textRef.current,
            start: 'top 80%',
          },
        },
        {
          selector: '.gsp-des',
          initialProperties: { opacity: 1, y: 0 },
          animation: {
            y: 40,
            ease: 'power4.out',
            opacity: 0,
            duration: 1, // Add the duration property
            delay: 1.4,
          },
          scrollTrigger: {
            trigger: textRef.current,
            start: 'top 80%',
          },
        },
        {
          selector: '.gsp-link',
          initialProperties: { opacity: 1, y: 0 },
          animation: {
            y: 40,
            ease: 'power4.out',
            opacity: 0,
            duration: 1, // Add the duration property
            delay: 1.8,
          },
          scrollTrigger: {
            trigger: textRef.current,
            start: 'top 80%',
          },
        },
        // Add more elements as needed
      ]

      elementsToAnimate.forEach((element) => {
        gsap.set(element.selector, element.initialProperties)
        gsap.from(element.selector, element.animation)
      })
    }
  }, [])
  const router = useRouter()
  const isExecutivesPage = router.pathname === '/executives'
  const isCompaniesPage = router.pathname === '/companies'
  // const link = userLoggedIn
  //   ? `/${
  //       userDetails?.company_id ? 'companieslite' : 'executive-dashboard'
  //     }/dashboard`
  //   : 'companies/buildcompany'

  return (
    <section className={`${styles.act_bannerwrapper} px-0`}>
      {Bannervideo ? (
        <video
          className={`${styles.act_bannerFig} act-imgfit d-block`}
          loop
          muted
          autoPlay
          preload="auto"
          crossOrigin="anonymous"
          playsInline
          tabIndex={0}
          poster={Poster.src}
        >
          <source src={videoUrl} type="video/mp4" />
        </video>
      ) : (
        <Image
          className={`${styles.act_bannerFig} act-imgfit d-block`}
          src={imgUrl}
          alt={''}
        />
      )}
      <div className={`${styles.act_bannerContent} act-flexVr flex-column`}>
        <Container>
          <Row>
            {
              // Executive page
              isExecutivesPage ? (
                <Col xl={11} lg={12} className="mx-auto text-center">
                  <h1
                    className={`${
                      router.pathname === '/'
                        ? 'h1 '
                        : router.pathname === '/executives'
                          ? `${styles['act-wordbreak']} fs-64 act-wordtarget`
                          : 'fs-64'
                    } text-center textmask`}
                    ref={textRef}
                    dangerouslySetInnerHTML={{ __html: bannerText }}
                  />
                  <p className="fs-20 px-4 px-md-5 mx-xl-5 gsp-des">
                    {bannerDescription}
                  </p>
                  {buttonText && (
                    <div className={`${gradientStyle.act_main_persBtn}`}>
                      <Link
                        href={buttonURL || '/'}
                        className="act-btn act-btn--lg act-btn-default mt-4 mt-md-5 gsp-link"
                      >
                        {buttonText}
                      </Link>
                      {!userLoggedIn &&
                        typeof window !== 'undefined' &&
                        window.location.hostname !== 'actualized.ai' && (
                          <Link
                            href={comparisonURL || '/'}
                            className={`${gradientStyle.act_persBtn} act-btn text-white align-content-center mt-4 mt-md-5 gsp-link`}
                            onClick={handleComparisonClick}
                          >
                            <NewBadge />
                            {comparisonButton}
                          </Link>
                        )}
                    </div>
                  )}
                </Col>
              ) : // Compaines page
              isCompaniesPage ? (
                <Col
                  xl={11}
                  lg={12}
                  className="act_mobileban mx-auto text-center"
                >
                  <h1
                    className="fs-64 text-center textmask"
                    ref={textRef}
                    dangerouslySetInnerHTML={{ __html: bannerText }}
                  />
                  <p className="fs-20 px-4 px-md-0 gsp-des">
                    {bannerDescription}
                  </p>
                  <div className={styles.act_btngroup}>
                    {/* {buttonText && (
                      <Link
                        href={link}
                        className="act-btn act-btn-auto act-btn-default gsp-link"
                      >
                        {buttonText}
                      </Link>
                    )} */}
                    {buttonText2 && (
                      <div className={`${gradientStyle.act_main_persBtn}`}>
                        <Link
                          href={buttonURL2 || '/'}
                          className="act-btn act-border act-btn-auto act-btn--txt-wh mt-md-5 gsp-link"
                        >
                          {buttonText2}
                        </Link>
                        {!userLoggedIn &&
                          typeof window !== 'undefined' &&
                          window.location.hostname !== 'actualized.ai' && (
                            <Link
                              href={comparisonURL || '/'}
                              className={`${gradientStyle.act_persBtn} act-btn text-white align-content-center mt-4 mt-md-5 gsp-link`}
                            >
                              <NewBadge />
                              {comparisonButton}
                            </Link>
                          )}
                      </div>
                    )}
                  </div>
                </Col>
              ) : (
                // Default banner
                <Col xl={11} lg={12} className="mx-auto text-center">
                  <h1
                    className={`${
                      router.pathname === '/' ? 'h1' : 'fs-64'
                    } text-center textmask gsap-higlight`}
                    ref={textRef}
                    dangerouslySetInnerHTML={{ __html: bannerText }}
                  />
                  <p className="fs-20 px-md-5 mx-xl-5 gsp-des pb-xl-2">
                    {bannerDescription}
                  </p>
                  {Bannervideo ? (
                    <div className={`${gradientStyle.act_main_persBtn}`}>
                      <Link
                        href={buttonURL || '/'}
                        className="act-btn act-btn--lg act-btn-default mt-4 mt-md-5 gsp-link"
                      >
                        {buttonText}
                      </Link>
                      {!userLoggedIn &&
                        typeof window !== 'undefined' &&
                        window.location.hostname !== 'actualized.ai' && (
                          <Link
                            href={comparisonURL || '/'}
                            className={`${gradientStyle.act_persBtn} act-btn text-white align-content-center mt-4 mt-md-5 gsp-link`}
                            onClick={handleComparisonClick}
                          >
                            <NewBadge />
                            {comparisonButton}
                          </Link>
                        )}
                    </div>
                  ) : null}
                </Col>
              )
            }
          </Row>
        </Container>
      </div>
    </section>
  )
}

export default Banner
