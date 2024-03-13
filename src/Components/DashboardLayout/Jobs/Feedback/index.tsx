import React from 'react'
import styles from "./feedback.module.scss"

const Feedback = () => {
  return (
    <div className={`${styles['act-feedback-wraper']} act-bgradial`}>
        <div>
            <h2>Left wrapper</h2>
        </div>
        <div className='act-border-rec'>
            <h2>Right wrapeer</h2>
        </div>
    </div>
  )
}
export default Feedback


