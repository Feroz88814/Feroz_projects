import React, { useState } from 'react'
import styles from './card.module.scss'

const JobRolesCard = () => {
  const [selectedValues, setSelectedValues] = useState<any[]>([])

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

  const toggleSelection = (word: any) => {
    if (selectedValues.includes(word)) {
      setSelectedValues(selectedValues.filter((item) => item !== word))
    } else {
      setSelectedValues([...selectedValues, word])
    }
  }
  const options = [
    {
      value: 'CTO',
      label: 'Chief Technology Officer (CTO)',
    },
    {
      value: 'CFO',
      label: 'Chief Financial Officer (CFO)',
    },
    {
      value: 'COO',
      label: 'Chief Operating Officer',
    },
    {
      value: 'CMO',
      label: 'Chief Marketing Officer',
    },
    {
      value: 'CHRO',
      label: 'Chief Human Resources Officer',
    },
    {
      value: 'CDO',
      label: 'Chief Data Officer',
    },
  ]
  
  return (
    <>
      <div className={styles.card}>
        {wordsArray.map((word) => (
          <p
            className={`fs-40 ${
              selectedValues.includes(word) ? styles.selected : ''
            } ${styles.p}`}
            key={word}
            onClick={() => toggleSelection(word)}
          >
            {word}
          </p>
        ))}
      </div>
      <div className={styles['act-overlay']}>
        {options?.map((el:any) => (
          <p className='fs-40' key={el.value}>{el.value}</p>
        ))}
      </div>
    </>
  )
}

export default JobRolesCard
