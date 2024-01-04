import React from 'react'
import styles from '../../../styles/pages/executives.module.scss'
import { Container } from 'react-bootstrap'
import MultiTextAnimation from '../../Common/MultiTextAnimation'

const ExecCheckMembership = (props: any) => {
  const { heading } = props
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
  return (
    <section className="act-section100 act-overflow">
      <Container className="mx-auto text-center">
        <h2 className={`${styles.membership} h1 `}>
          {textOutsideSpan}{' '}
          <MultiTextAnimation words={[textInsideSpan]} wait={3000} />
        </h2>
        {/* //   dangerouslySetInnerHTML={{ __html: heading }}
        // /> */}
        <button className="act-btn act-btn-primary mt-4 mt-md-5">
          Check Membership
        </button>
      </Container>
    </section>
  )
}

export default ExecCheckMembership
