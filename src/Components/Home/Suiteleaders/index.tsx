import React, { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import styles from './Sections.module.scss'
// import MultiTextAnimation from '../../Common/MultiTextAnimation'
// import YourComponent from '../../Common/Textslide'
import AnimatedText from '../../Common/Textslide'


gsap.registerPlugin(ScrollTrigger)

const SuiteLeaders = (props: any) => {
  const { headingFirst, headingLast } = props
  const texts = ['is backed by', 'is built by', 'and built for'];
  // const textsArray = dynamicTexts.map((text:any) => text.slider_text)
  const handleSectionInView = () => {
    // Start your animation or any other actions when the section is in view
    console.log('Section is in view!');
  };
  useEffect(() => {
    gsap.from('.gsp-section .txt-scroll', {
      opacity: 0,
      y: 80,
      stagger: 0.3,
      delay: 1,
      duration: 1,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.gsp-section',
        start: 'top 80%', // Adjust the start position as needed
      },
    })
  }, [])
  return (
    <section className="act-section100 act-overflow">
      <Container>
        <Row>
          <Col xxl={9} xl={11} lg={12} className="mx-auto text-center gsp-section">
            <h2 className={`${styles.act_slideheading} h1 px-xl-5 txt-scroll`}>
              {headingFirst}
              {/* <MultiTextAnimation
                words={textsArray}
                wait={3000}
              /> */}
               <AnimatedText texts={texts} onInView={handleSectionInView} />
              {headingLast}
            </h2>
            <button className="act-btn act-btn-primary mt-4 mt-md-5 txt-scroll">Check Membership
            </button>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default SuiteLeaders
