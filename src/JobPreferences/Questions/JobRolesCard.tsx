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

  return <div className={styles.card}>{wordsArray.map(word=><p className='fs-40' key={word}>{word}</p>)}</div>
}

export default JobRolesCard
