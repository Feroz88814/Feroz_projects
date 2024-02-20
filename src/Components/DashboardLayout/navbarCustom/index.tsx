// components/DashboardLayout/Header.js
import React from 'react'
import Image from 'next/image'
import styles from './navbarCustom.module.scss'
import NavbarLogo from '../../../../public/images/svg/mobile-logo.svg'
import Link from 'next/link'
import AuthorFig from '../../../../public/images/dashboard/admin-profile.png'

interface NavbarCustomProps {
  authorName: string
  authorDesignation: string
}

const NavbarCustom: React.FC<NavbarCustomProps> = ({
  authorName,
  authorDesignation,
}) => {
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
          <div className={styles.authorInfo}>
            <Image
              className={`${styles['act-author-profile']}`}
              height={40}
              width={40}
              src={AuthorFig}
              alt="profile figure"
              priority
            />
            <div>
              <h6 className="fs-16 mb-0">{authorName}</h6>
              <span className={`fs-12 txt-blue-50 ${styles.authorDesignation}`}>
                {authorDesignation}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default NavbarCustom
