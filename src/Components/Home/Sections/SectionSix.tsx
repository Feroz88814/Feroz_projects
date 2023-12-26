import React from 'react'
import styles from './Sections.module.scss'

const SectionSix = () => {
  return (
    <div className={styles.section_six}>
        <div className={styles.head_text}> 
        Actualized <span>is</span> <span>backed by</span> C-Suite Leaders.
        </div>
        <button className={styles.btn}>
        Check Membership
        </button>
    </div>
  )
}

export default SectionSix