import React, { useEffect } from 'react'
import { Row, Col, Container } from 'react-bootstrap'
import styles from './News.module.scss'
import IntroPanel from './introPanel'
import RecentNews from './recentNews'
import tickIcon from '../../../public/images/svg/dashboard/news/tick.svg'
import decline from '../../../public/images/svg/dashboard/news/decline.svg'
import oppturnityIcon from '../../../public/images/svg/dashboard/news/oppturnity.svg'
import { showToast, useRemoveBodyBorder } from '../../Components/Common/Methods'
import { getNews } from '../../pages/api/companiesLite'

const News = () => {
  const apiUrl = '/api/introPanel'
  useRemoveBodyBorder()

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

  // const [introPanelData, setIntroPanelData] = useState({
  //   date: 'Monday, 24th December ',
  //   greeting: 'Good evening, John!',
  // })

  useEffect(() => {
    getNews()
      .then((res) => console.log('raj', res.data))
      .catch((err) => showToast(err.message))
  }, [])

  return (
    <div className={styles['act-news-container']}>
      <Container fluid>
        <Row>
          <Col md={12} xl={12}>
            <div className={styles['act-blockgrid']}>
              <IntroPanel apiUrl={apiUrl} />
              <RecentNews cardData={cardData} />
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default News
