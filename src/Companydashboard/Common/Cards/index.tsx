// components/CustomCard.tsx
import React from 'react'
import styles from './Cards.module.scss'
import Image from 'next/image'

interface CustomCardProps {
  title: string
  description: string
  imageUrl: any
}

const CustomCard: React.FC<CustomCardProps> = ({
  title,
  description,
  imageUrl,
}) => {
  return (
    <div className={`${styles.act_recCard} act-cardrec gap-4`}>
      <span className={`${styles.act_recCard__number} fw-medium`}>
        <Image src={imageUrl} alt="profile" width={60} height={60} />
      </span>
      <div className={`${styles.act_recCard__left}`}>
        <h1 className={`${styles.act_recCard__head} fw-semibold`}>{title}</h1>
        <p className={`${styles.act_recCard_title}`}>{description}</p>
      </div>
    </div>
  )
}

export default CustomCard
