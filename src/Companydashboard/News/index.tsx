import React from 'react'
import { Row, Col, Container } from 'react-bootstrap'
import styles from './News.module.scss'
import IntroPanel from './introPanel'
import RecentNews from './recentNews'
import { useRemoveBodyBorder } from '../../Components/Common/Methods'
import Head from 'next/head'
//import { getNews } from '../../pages/api/companiesLite'

const News = ({ cardData, setLoader }: any) => {
  useRemoveBodyBorder()
  // const [cardData, setCardData] = React.useState<any[]>([])
  // React.useEffect(() => {
  //   getNews()
  //     .then((res) => setCardData(res.data.data))
  //     .catch((err) => showToast(err.message))
  // }, [])

  return (
    <div className={styles['act-news-container']}>
      <Head>
        <title>Actualized | News </title>
      </Head>
      <Container fluid>
        <Row>
          <Col md={12} xl={12}>
            <div className={styles['act-blockgrid']}>
              <IntroPanel />
              {cardData && (
                <RecentNews cardData={cardData} setLoader={setLoader} />
              )}
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default News
