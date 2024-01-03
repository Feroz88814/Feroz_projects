import React from 'react'
import styles from '../../../styles/pages/executives.module.scss'
import { Container } from 'react-bootstrap'

const ExecCheckMembership = (props: any) => {
  const { heading } = props
  return (
    <section className="act-section100 act-overflow">
      <Container className="mx-auto text-center">
        <h2
          className={`${styles.membership} h1 px-xl-5`}
          dangerouslySetInnerHTML={{ __html: heading }}
        />
        <button className="act-btn act-btn-primary mt-4 mt-md-5">
          Check Membership
        </button>
      </Container>
    </section>
  )
}

export default ExecCheckMembership
