import React, { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import styles from '../../../styles/pages/executives.module.scss'
import { Container } from 'react-bootstrap'
import MultiTextAnimation from '../../Common/MultiTextAnimation'
import Link from 'next/link'

gsap.registerPlugin(ScrollTrigger)

const ExecCheckMembership = (props: any) => {
  const { heading, button } = props
  function separateTextFromSpan(text: string) {
    // Use regular expressions to extract text inside and outside the span tag
    const regex = /<span>(.*?)<\/span>/
    const match = text.match(regex)

    if (match) {
      const textInsideSpan = match[1].trim()
      const textOutsideSpan = text.replace(match[0], '').trim()

      return [textInsideSpan, textOutsideSpan]
    } else {
      // If no span tag is found, treat the entire response as outside span
      return ['', text.trim()]
    }
  }
  const [textInsideSpan, textOutsideSpan] = separateTextFromSpan(heading)
  useEffect(() => {
    // GSAP animation
    gsap.from('.gsp-herosec .txt', {
      opacity: 0,
      y: 80,
      stagger: 0.3,
      delay: 1,
      duration: 1,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.gsp-herosec',
        start: 'top 80%',
      },
    })
  }, [])
  return (
    <section className="act-section100 act-overflow">
      <Container className="mx-auto text-start text-lg-center gsp-herosec">
        <h2 className={`${styles.membership} h1 txt`}>
          {textOutsideSpan}{' '}
          <MultiTextAnimation words={[textInsideSpan]} wait={3000} />
        </h2>
        {button && (
          <Link
            href={button.url}
            className="act-btn act-btn-primary mt-4 mt-md-5 txt w-auto"
          >
            {button.text}
          </Link>
        )}
      </Container>
    </section>
  )
}

export default ExecCheckMembership
