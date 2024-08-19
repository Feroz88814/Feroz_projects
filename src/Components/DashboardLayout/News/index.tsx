import React, { useState } from 'react'
import { Row, Col, Container } from 'react-bootstrap'
import styles from './News.module.scss'
import ActualizedBlogs from './actualizedBlogs'
import { news } from '../../../pages/api/cms-api'
import {
  useRemoveBodyBorder,
  useWindowSize,
} from '../../../Components/Common/Methods'
//import { getExecNews } from '../../../pages/api/dashboard'
import RecentNews from '../../../Companydashboard/News/recentNews'
import IntroPanel from '../../../Companydashboard/News/introPanel'
import ModalOverlay from '../../../Onboarding/Common/screenOverlay'
import Head from 'next/head'

const News = ({ cardData, setLoader }: any) => {
  useRemoveBodyBorder()
  const [blogsData, setBlogsData] = useState<any>()
  const [loading, setLoading] = useState(false)

  React.useEffect(() => {
    setLoading(true)
    // getExecNews()
    //   .then((res) => {
    //     setCardData(res.data.data)
    //   })
    //   .catch((err) => showToast(err.message))
    //   .finally(() => setLoading(false))
    const fetchNews = async () => {
      const newsData = await news()
      setBlogsData(newsData)
      setLoading(false)
    }
    fetchNews()
  }, [])
  const { width } = useWindowSize()
  const isDesktop = width >= 768

  return (
    <div className={styles['act-news-container']}>
      <Head>
        <title>Actualized | News</title>
      </Head>
      <Container className="px-0" fluid>
        <Row className={isDesktop ? 'pt-4' : 'pt-4 gap-3'}>
          <Col md={7} xl={8}>
            <div className={styles['act-blockgrid']}>
              <IntroPanel />
              {cardData && (
                <RecentNews
                  cardData={cardData}
                  setLoader={setLoader}
                  type={'executive'}
                />
              )}
            </div>
          </Col>
          <Col md={5} xl={4}>
            <ActualizedBlogs blogsData={blogsData} />
          </Col>
        </Row>
      </Container>
      {loading && <ModalOverlay />}
    </div>
  )
}

export default News
