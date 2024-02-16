// pages/onboarding/ceo.tsx
import React, { useEffect, useState } from 'react'
import styles from './Onboarding.module.scss'
import Image from 'next/image'
import animateGif from '../../../public/images/onboarding/animatevideo.gif'
import Logovertical from '../../../public/images/svg/logo-v.svg'
import logoCircle from '../../../public/images/svg/blueLogo.svg'
import Link from 'next/link'

const Leftvideo: React.FC = () => {
  const [isDesktop, setIsDesktop] = useState(true)

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 767)
    }

    // Initial check
    handleResize()

    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])
  return isDesktop ? (
    <div className={`${styles.act_gifcontainer} act-giftwrap`}>
      <div className={styles.act_logoCenter}>
        <Link href="/">
          <Image
            className={styles.act_logotxt}
            src={Logovertical}
            alt="logo vertical"
          />
        </Link>
        {/* condition based */}
        <div className={`${styles.minleftvideo}`}>
          <Link href="/">
            <Image
              src={logoCircle}
              height={135}
              width={135}
              alt="logo vertical"
            />
          </Link>
        </div>
      </div>
      <div className={styles.act_gifcontainer__wrap}>
        <Image
          className={`${styles.act_gifFig} act-imgfit d-block`}
          priority={true}
          src={animateGif}
          alt="animate gif image"
        />
      </div>
    </div>
  ) : null
}

export default Leftvideo
