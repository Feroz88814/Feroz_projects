import React, { useEffect, useState } from 'react'
import DashboardLayout from '../../Companydashboard'
import { Row, Col, Container } from 'react-bootstrap'
import styles from './News.module.scss'
import IntroPanel from './introPanel'
import RecentNews from './recentNews'
import tickIcon from '../../../public/images/svg/dashboard/news/tick.svg'
import decline from '../../../public/images/svg/dashboard/news/decline.svg'
import oppturnityIcon from '../../../public/images/svg/dashboard/news/oppturnity.svg'

const News = () => {
  const apiUrl = '/api/introPanel'

  const cardData = [
    {
      heading: 'Request Accepted',
      description:
        'Bradley Cooper has accepted your request to connect. You can now view his portfolio.',
      link: '/learn-more-1',
      linktext: 'View Portfolio',
      icon: tickIcon,
    },
    {
      heading: 'Request Declined',
      description: 'Doug Judy has declined your offer',
      link: '/learn-more-2',
      linktext: 'Open Offers Declined',
      icon: decline,
    },
    {
      heading: 'Request Accepted',
      description:
        'Bruno Mars has accepted your request to connect. You can now view his portfolio.',
      link: '/learn-more-3',
      linktext: 'View Portfolio',
      icon: oppturnityIcon,
    },
  ]

  const [introPanelData, setIntroPanelData] = useState({
    date: 'Monday, 24th December ',
    greeting: 'Good evening, John!',
  })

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

  return (
    <DashboardLayout>
      <div className={styles['act-news-container']}>
        <Container fluid>
          <Row>
            <Col md={12} xl={12}>
              <div className={styles['act-blockgrid']}>
                <IntroPanel apiUrl={apiUrl} mockData={introPanelData} />
                <RecentNews cardData={cardData} />
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </DashboardLayout>
  )
}

export default News
