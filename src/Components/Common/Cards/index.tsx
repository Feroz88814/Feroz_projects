// components/CustomCard.tsx
import React from 'react'
import styles from './Cards.module.scss'

interface CustomCardProps {
  title: string
  description: string
  number: any
}

const CustomCard: React.FC<CustomCardProps> = ({
  title,
  description,
  number,
}) => {
  return (
    <div className={`${styles.act_recCard} act-cardrec`}>
      <div className={`${styles.act_recCard__left}`}>
        <h4 className="fs-18 fw-semibold">{title}</h4>
        <p className={`${styles.act_recCard_des}`}>{description}</p>
      </div>
      <span className={`${styles.act_recCard__number} fw-medium`}>
        {number}
      </span>
    </div>
  )
}

export default CustomCard
