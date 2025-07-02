// components/FlickrLoader.tsx
import React from 'react'
import styles from '../dashboard/flickrLoader.module.scss'
const FlickrLoader = () => {
  return (
    <div className={styles.loaderContainer}>
      <div className={styles.waveWrapper}>
        <img src="/images/dashboard/Act_Loader.jpg" alt="Loading..." className={styles.waveImage} />
      </div>
    </div>
  )
}

export default FlickrLoader
