import React from 'react'
import styles from "./feedback.module.scss"

const Feedback = () => {
  return (
    <div className={`${styles['act-feedback-wraper']} act-bgradial`}>
        <div>
          <div className={styles.textContent}>
            <h2 className='fs-40'>Congratulations on your new job!</h2>
            <p className='fs-16'>Help us get better by giving us 2mins of your time!</p>
          </div>
        </div>
        <div className='act-border-rec'>
            <h2>Right wrapeer</h2>
        </div>
    </div>
  )
}
export default Feedback


