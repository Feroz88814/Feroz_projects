
import React from 'react'
import styles from '../dashboard/flickrLoader.module.scss'
import brandLogo from '../../../public/images/svg/blueLogo.svg'
import Image from 'next/image'
const FlickrLoader = () => {
  return (
    <div className={styles.loaderContainer}>
      <div className={styles.waveWrapper}>
        <Image className={styles.waveImage} src={brandLogo} alt="Image logo" />
      </div>
    </div>
  )
}

export default FlickrLoader
