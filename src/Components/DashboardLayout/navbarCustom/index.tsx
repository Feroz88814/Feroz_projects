// components/DashboardLayout/Header.js
import React from 'react'
import Image from 'next/image'
import styles from './navbarCustom.module.scss'
import NavbarLogo from '../../../../public/images/svg/mobile-logo.svg'
import Link from 'next/link'
import AuthorFig2 from '../../../../public/images/dashboard/user_profile.webp'
import { NavbarCustomProps } from '../DashboardLayout'
import { useWindowSize } from '../../Common/Methods'

const NavbarCustom: React.FC<NavbarCustomProps> = ({
  authorName,
  authorDesignation,
  companyName,
  crole,
  profileimg,
}) => {
  const { width } = useWindowSize()

  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold

  return (
    <header className={`${styles.headersticky} act-sideexpand`}>
      <div className={`${styles['act-navbarcustom']}`}>
        <div className={styles.logoContainer}>
          <Link href="/">
            <Image
              height={44}
              width={185}
              src={NavbarLogo}
              alt="Logo"
              className={`${styles['act-logo']}`}
            />
          </Link>
        </div>
        <div className={`${styles['act-navbarcustom__right']}`}>
          {crole === 'dashboard' && (
            <Link
              className={`${styles['act-navlink']} act-link act-link--info fs-16`}
              href="/jobPreference/Questions"
            >
              Update Job Preferences
            </Link>
          )}
          <div className={styles.authorInfo}>
            <Image
              className={`${styles['act-author-profile']}`}
              height={40}
              width={40}
              src={crole === 'dashboard' ? profileimg : AuthorFig2}
              alt=""
              priority
            />
            {isDesktop && (
              <div className={`${styles['act-auther-cnt']}`}>
                <h6 className="fs-16 mb-0">{authorName}</h6>
              {companyName && 
                <p
                  className={`fs-14 txt-blue-50 ${styles.authorDesignation}`}
                >
                  {companyName}
                </p>
              }
                
                <span
                  className={`fs-12 txt-blue-50 ${styles.authorDesignation}`}
                >
                  {authorDesignation}
                </span>
                
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default NavbarCustom
