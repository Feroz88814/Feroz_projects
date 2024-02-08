// components/DashboardLayout/Header.js
import React from 'react'
import Image from 'next/image'
import styles from './navbarCustom.module.scss'
import NavbarLogo from '../../../../public/images/svg/mobile-logo.svg'
import Link from 'next/link'

const NavbarCustom = () => {
  return (
    <header className={`${styles.headersticky} act-sideexpand`}>
      <div className={`${styles['act-navbarcustom']}`}>
        <div className={styles.logoContainer}>
          <Image
            height={44}
            width={185}
            src={NavbarLogo}
            alt="Logo"
            className={styles.logo}
          />
        </div>
        <div className={`${styles['act-navbarcustom__right']}`}>
          <Link className="act-link act-link--info fs-16" href={''}>
            Update Job Preferences
          </Link>
          <span className={styles.adminName}>Admin Name</span>
        </div>
      </div>
    </header>
  )
}

export default NavbarCustom
