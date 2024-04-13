import React, { useEffect, useState } from 'react'
import DashboardLayout from '../DashboardLayout'
import { Row, Col, Container } from 'react-bootstrap'
import styles from './News.module.scss'
import ActualizedBlogs from './actualizedBlogs'
import IntroPanel from './introPanel'
import RecentNews from './recentNews'
import tickIcon from '../../../../public/images/svg/dashboard/news/tick.svg'
import oppturnityIcon from '../../../../public/images/svg/dashboard/news/oppturnity.svg'
import { news } from '../../../pages/api/cms-api'
import { useWindowSize } from '../../../Components/Common/Methods'
const News = () => {
  const apiUrl = '/api/introPanel'

  const cardData = [
    {
      heading: 'To do',
      description:
        'Update your opportunity preferences so we can send relevant recommendations',
      link: '/learn-more-1',
      linktext: 'Open Preferences',
      icon: tickIcon,
    },
    {
      heading: 'To do',
      description: 'Update your notification preferences',
      link: '/learn-more-2',
      linktext: 'Open Preferences',
      icon: tickIcon,
    },
    {
      heading: 'New opportunity',
      description: 'Your profile was sent to 1 company this week',
      link: '/learn-more-3',
      linktext: 'View outreach details',
      icon: oppturnityIcon,
    },
  ]

  const [introPanelData, setIntroPanelData] = useState({
    date: 'Monday, 24th December ',
    greeting: 'Good evening, Alex!',
  })
  const [blogsData, setBlogsData] = useState<any>()

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetch(apiUrl).then((res) => res.json())
        setIntroPanelData(data)
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }
    fetchData()
  }, [apiUrl])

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
                <IntroPanel apiUrl={apiUrl} mockData={introPanelData} />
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
