import React from 'react'
import styles from './card.module.scss'
const JobRolesCard = () => {
  const wordsArray = [
    'CTO',
    'GC',
    'CXO',
    'CDO',
    'CHRO',
    'CSO',
    'CDO',
    'CEO',
    'CIO',
    'CFO',
    'CMO',
    'CCO',
    'CPO',
    'CAO',
    'CGO',
  ]

  return (
    <div className={styles.card}>
      {wordsArray.map((word) => (
        <div key={word}>
          {' '}
          <p className="fs-40">{word}</p>{' '}
        </div> 
      ))}
    </div>
  )
}

export default JobRolesCard
