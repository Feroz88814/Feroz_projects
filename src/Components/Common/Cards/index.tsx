// components/CustomCard.tsx
import React from 'react'
import styles from './Cards.module.scss'

interface CustomCardProps {
  title?: string
  description?: string
  number?: any
  cardType?: 'insights' | 'jobs' | 'dashboard'
}

const CustomCard: React.FC<CustomCardProps> = ({
  title,
  description,
  number,
  cardType,
}) => {
  return (
    <div className="act-card-gradient h-100">
      {cardType && (
        <>
          {cardType === 'dashboard' && (
            <div className={`${styles.act_recCard} ${styles.act_recCard_inline} act-cardrec`}>
              <div className={`${styles.act_recCard__left}`}>
                <h4 className="fs-18 fw-semibold">{title}</h4>
                <p className={`${styles.act_recCard_des}`}>{description}</p>
              </div>
              <span className={`${styles.act_recCard__number} fw-medium`}>
                {number}
              </span>
            </div>
          )}
          {cardType === 'insights' && (
            <div className={`${styles.act_recCard} act-cardrec`}>
              <h3 className={`fw-semibold ${styles['act_recCard-title']}`}>{title}</h3>
              <p className={`${styles.act_recCard_des} txt-blue-70 fw-reg`}>{description}</p>
            </div>
          )}
          {cardType === 'jobs' && <p>Jobs content</p>}
        </>
      )}
    </div>
  )
}

export default CustomCard
