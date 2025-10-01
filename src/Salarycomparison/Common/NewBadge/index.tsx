import React from 'react'
import styles from './NewBadge.module.scss'

interface NewBadgeProps {
  text?: string // Default "NEW"
  className?: string
}

const NewBadge: React.FC<NewBadgeProps> = ({ text = 'NEW', className }) => {
  return <div className={`${styles.newBadge}`}><span >{text}</span></div>
}

export default NewBadge
