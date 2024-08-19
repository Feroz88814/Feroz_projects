import React from 'react'
import axios from 'axios'
import { base_url } from './api/base'
import { Container, Row, Col } from 'react-bootstrap'
import styles from '../styles/pages/TermsConditions.module.scss'
import Head from 'next/head'
function PrivacyPolicy({ data }: any) {
  return (
    <section className={`${styles.privacy_policy}`}>
      <Head>
        <title>Actualized | Privacy Policy</title>
      </Head>
      <Container>
        <div className="col-md-11 mx-auto">
          <Row>
            <Col md={5}>
              <div className={styles.act_sidesticky}>
                <h1
                  className="h2"
                  dangerouslySetInnerHTML={{ __html: data.title }}
                />
              </div>
            </Col>
            <Col md={7} dangerouslySetInnerHTML={{ __html: data.content }} />
          </Row>
        </div>
      </Container>
    </section>
  )
}

export default PrivacyPolicy
export async function getServerSideProps() {
  try {
    const response = await axios.post(`${base_url}/privacy-policy`)
    const data = response.data.data[0]
    return { props: { data } }
  } catch (error: any) {
    return { props: { error: error.message } }
  }
}
