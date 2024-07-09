import Link from 'next/link'
import React from 'react'
import Image from 'next/image'
import styles from './News.module.scss'
import tickIcon from '../../../public/images/svg/dashboard/news/tick.svg'
import decline from '../../../public/images/svg/dashboard/news/decline.svg'
import { markasReadUnread } from '../../pages/api/companiesLite'
import { markasReadUnreadexe } from '../../pages/api/dashboard'

const RecentNews = ({ cardData, setLoader, type }: any) => {
  const handleMarkread = (id: any) => {
    if (type) {
      markasReadUnreadexe({ notification_id: id, read_status: true }).then(
        () => {
          setLoader(true)
        },
      )
    } else {
      markasReadUnread({ notification_id: id, read_status: true }).then(() => {
        setLoader(true)
      })
    }
  }
  return (
    <div
      className={`act-panel act-panel--shadow ${styles['act-panelcard-group']}`}
    >
      <h4 className={`${styles.news} mb-3 pb-md-1`} style={{color:"#04102B"}}>Recent News</h4>
      {cardData.map((card: any) => (
        <React.Fragment key={card._id}>
          <div
            className={`${styles['act-panel-card']} ${
              !card?.read_status ? styles['newsOnclick'] : 'readColor'
            }`}
            onClick={() => (!card?.read_status ? handleMarkread(card._id) : '')}
          >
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

            {!card?.isCMSNotification ? (
              <Link
                className="act-link act-link--pri text-center text-decoration-underline ms-5 ps-4 ms-lg-0 ps-lg-0"
                href={`/${
                  type ? card?.link : card?.link + '/#' + card?.search_id
                }`}
              >
                View More
              </Link>
            ) : (
              card?.link && (
                <Link
                  className="act-link act-link--pri text-center text-decoration-underline ms-5 ps-4 ms-lg-0 ps-lg-0"
                  href={`${card?.link ? card?.link : ''}`}
                >
                  View More
                </Link>
              )
            )}
          </div>
          {/* <hr className={`m-0 ${styles['act-panel-hr']}`} /> */}
        </React.Fragment>
      ))}
      {cardData.length === 0 && <h1 className="text-center">No news</h1>}
    </div>
  )
}

export default RecentNews
