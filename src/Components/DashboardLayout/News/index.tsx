import React, { useEffect, useState } from 'react'
import DashboardLayout from '../DashboardLayout'
import { Row, Col, Container } from 'react-bootstrap'
import styles from './News.module.scss'
import ActualizedBlogs from './actualizedBlogs'
import IntroPanel from './introPanel'
import RecentNews from './recentNews'
// import tickIcon from '../../../../public/images/svg/dashboard/news/tick.svg'
// import oppturnityIcon from '../../../../public/images/svg/dashboard/news/oppturnity.svg'
import { news } from '../../../pages/api/cms-api'
import { showToast, useWindowSize } from '../../../Components/Common/Methods'
import { getExecNews } from '../../../pages/api/dashboard'
const News = () => {
  const [cardData, setCardData] = useState<any[]>([])
  const [blogsData, setBlogsData] = useState<any>()

  React.useEffect(() => {
    getExecNews()
      .then((res) => setCardData(res.data.data))
      .catch((err) => showToast(err.message))
  }, [])

  useEffect(() => {
    const fetchNews = async () => {
      const newsData = await news()
      setBlogsData(newsData)
    }
    fetchNews()
  }, [])
  const { width } = useWindowSize()
  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold
  return (
    <DashboardLayout>
      <div className={styles['act-news-container']}>
        <Container className="px-0" fluid>
          <Row className={isDesktop ? 'pt-4' : 'pt-4 gap-3'}>
            <Col md={7} xl={8}>
              <div className={styles['act-blockgrid']}>
                <IntroPanel />
                <RecentNews cardData={cardData} />
              </div>
            </Col>
            <Col md={5} xl={4}>
              <ActualizedBlogs blogsData={blogsData} />
            </Col>
          </Row>
        </Container>
      </div>
    </DashboardLayout>
  )
}

export default News
