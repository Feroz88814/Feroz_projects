import Link from 'next/link'
import React from 'react'
import Image from 'next/image'
import styles from './News.module.scss'

interface NewsCardProps {
  cardData: {
    heading: string
    description: string
    link: string
    linktext?: string
    icon: any
  }[]
}

const RecentNews: React.FC<NewsCardProps> = ({ cardData }) => {
  return (
    <div
      className={`act-panel act-panel--shadow ${styles['act-panelcard-group']}`}
    >
      <h4 className="txt-blue-50 fs-20 mb-3 pb-md-1">Recent News</h4>
      {cardData.map((card, index) => (
        <React.Fragment key={index}>
          <div className={styles['act-panel-card']}>
            <div className={styles['act-media']}>
              <div className={`${styles['act-icon-sqr']} act-flexVr`}>
                <Image height={20} width={20} src={card.icon} alt="icon" />
              </div>
              <div className={styles['act-media__content']}>
                <h4 className="mb-1 fs-20">{card.heading}</h4>
                <p className={styles['act-panel-card__des']}>
                  {card.description}
                </p>
              </div>
            </div>
            <Link
              className="act-link act-link--pri text-center text-decoration-underline ms-5 ps-4 ms-lg-0 ps-lg-0"
              href={'#'} //card.link removed temporarely
              style={{ cursor: 'not-allowed' }}
            >
              {card.linktext}
            </Link>
          </div>
          <hr className={`m-0 ${styles['act-panel-hr']}`} />
        </React.Fragment>
      ))}
    </div>
  )
}

export default RecentNews
