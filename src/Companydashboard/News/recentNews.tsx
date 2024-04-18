import Link from 'next/link'
import React from 'react'
import Image from 'next/image'
import styles from './News.module.scss'
import tickIcon from '../../../public/images/svg/dashboard/news/tick.svg'
import decline from '../../../public/images/svg/dashboard/news/decline.svg'
import { getNews } from '../../pages/api/companiesLite'
import { showToast } from '../../Components/Common/Methods'

const RecentNews = () => {
  const [cardData, setCardData] = React.useState<any[]>([])
  React.useEffect(() => {
    getNews()
      .then((res) => setCardData(res.data.data))
      .catch((err) => showToast(err.message))
  }, [])

  return (
    <div
      className={`act-panel act-panel--shadow ${styles['act-panelcard-group']}`}
    >
      <h4 className="txt-blue-50 fs-20 mb-3 pb-md-1">Recent News</h4>
      {cardData.map((card) => (
        <React.Fragment key={card._id}>
          <div className={styles['act-panel-card']}>
            <div className={styles['act-media']}>
              <div className={`${styles['act-icon-sqr']} act-flexVr`}>
                <Image
                  height={20}
                  width={20}
                  src={card.read_status ? tickIcon : decline}
                  alt="icon"
                />
              </div>
              <div className={styles['act-media__content']}>
                <h4 className="mb-1 fs-20">{card.notification_status}</h4>
                <p className={styles['act-panel-card__des']}>
                  {card.notification_desc}
                </p>
              </div>
            </div>
            <Link
              className="act-link act-link--pri text-center text-decoration-underline ms-5 ps-4 ms-lg-0 ps-lg-0"
              href={`/${card.link}`} 
            >
              View Profile
            </Link>
          </div>
          <hr className={`m-0 ${styles['act-panel-hr']}`} />
        </React.Fragment>
      ))}
    </div>
  )
}

export default RecentNews
