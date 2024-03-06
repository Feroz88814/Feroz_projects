// components/dashboard/SideNavigation.js
import React, { useEffect, useState } from 'react'
// import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/router'
import styles from '../SideNavigation/sidenavigation.module.scss'
import backarrowIcon from '../../../../public/images/svg/dashboard/double-arrow.svg'

import logoutIcon from "../../../../public/images/svg/dashboard/logout.svg"

// const dashboardPages = [
//   { icon: dashboardIcon, name: 'Dashboard', slug: 'dashboard' },
//   { icon: insightsIcon, name: 'Insights', slug: 'insights' },
//   { icon: newsIcon, name: 'News', slug: 'news' },
//   { icon: portfolioIcon, name: 'Portfolio', slug: 'portfolio' },
//   { icon: jobsIcon, name: 'Jobs', slug: 'jobs' },
// ]

interface Page {
  icon: string
  name: string
  slug: string
}

interface SideNavigationProps {
  pages: Page[]
  module: string
}

const SideNavigation: React.FC<SideNavigationProps> = ({ pages, module }) => {
  const [isExpanded, setExpanded] = useState(false)
  const router = useRouter()
  // const currentUrlPath = router.pathname
  // const targetPath =
  //   currentUrlPath === '/companieslite' ? '/dashboard' : currentUrlPath

  const handleExpandToggle = () => {
    setExpanded(!isExpanded)
  }

  useEffect(() => {
    if (isExpanded) {
      document.body.classList.add('act-sidebar-enable')
    } else {
      document.body.classList.remove('act-sidebar-enable')
    }

    return () => {
      document.body.classList.remove('act-sidebar-enable')
    }
  }, [isExpanded])

  return (
    <div
      className={`${styles['act-leftside-menu']} ${
        isExpanded ? styles['act-expanedMenu'] : null
      } act-gb-dashboard`}
    >
      <div
        className={`${styles['act-leftside-back']}`}
        onClick={handleExpandToggle}
      >
        <Image height={18} width={18} src={backarrowIcon} alt="back arrow" />
      </div>
      <nav>
        <ul className={styles.sidemenu_list}>
          {pages.map((page) => (
            <li
              className={`${styles.sidemenu_list__item} ${
                router.asPath === `/${module}/${page.slug}`
                  ? styles.active
                  : null
              }`}
              key={page.slug}
            >
              <div
                className={`${styles.sidemenulink} fs-18`}
                onClick={() => router.push(`/${module}/${page.slug}`)}
              >
                <Image src={page.icon} alt="icon" />
                <span>{page.name}</span>
              </div>
            </li>
          ))}
        </ul>
      </nav>
      <div className={styles['act-logout']}>
        <Image height={22} width={22} src={logoutIcon} alt="back arrow" />
        <span>Logout</span>
      </div>
    </div>
  )
}

export default SideNavigation
