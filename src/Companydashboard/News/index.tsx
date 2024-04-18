import React from 'react'
import { Row, Col, Container } from 'react-bootstrap'
import styles from './News.module.scss'
import IntroPanel from './introPanel'
import RecentNews from './recentNews'
import { useRemoveBodyBorder } from '../../Components/Common/Methods'

const News = () => {
  useRemoveBodyBorder()

  return (
    <div className={styles['act-news-container']}>
      <Container fluid>
        <Row>
          <Col md={12} xl={12}>
            <div className={styles['act-blockgrid']}>
              <IntroPanel />
              <RecentNews />
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default News
