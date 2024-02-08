// components/dashboard/SideNavigation.js
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/router'
import styles from '../SideNavigation/sidenavigation.module.scss'
import dashboardIcon from '../../../../public/images/svg/dashboard/dashboard.svg'
import insightsIcon from '../../../../public/images/svg/dashboard/insights.svg'
import newsIcon from '../../../../public/images/svg/dashboard/news.svg'
import portfolioIcon from '../../../../public/images/svg/dashboard/portfolio.svg'
import jobsIcon from '../../../../public/images/svg/dashboard/jobs.svg'
import backarrowIcon from '../../../../public/images/svg/dashboard/double-arrow.svg'

const dashboardPages = [
  { icon: dashboardIcon, name: 'Dashboard', slug: 'dashboard' },
  { icon: insightsIcon, name: 'Insights', slug: 'insights' },
  { icon: portfolioIcon, name: 'Portfolio', slug: 'portfolio' },
  { icon: newsIcon, name: 'News', slug: 'news' },
  { icon: jobsIcon, name: 'Jobs', slug: 'jobs' },
]

const SideNavigation = () => {
  const [isExpanded, setExpanded] = useState(false);
  const router = useRouter()

  const handleExpandToggle = () => {
    setExpanded(!isExpanded);
  };
  
  useEffect(() => {
    if (isExpanded) {
      document.body.classList.add('act-sidebar-enable');
    } else {
      document.body.classList.remove('act-sidebar-enable');
    }
    return () => {
      document.body.classList.remove('act-sidebar-enable');
    };
  }, [isExpanded]);

  return (
    <div className={`${styles['act-leftside-menu']} ${isExpanded ? styles['act-expanedMenu'] : null } act-gb-dashboard`}>
      <div className={`${styles['act-leftside-back']}`} onClick={handleExpandToggle}>
          <Image height={18} width={18} src={backarrowIcon} alt="back arrow" />
      </div>
      <nav>
        <ul className={styles.sidemenu_list}>
          {dashboardPages.map((page) => (
            <li
              className={`${styles.sidemenu_list__item} ${
                router.asPath === `/dashboard/${page.slug}`
                  ? styles.active
                  : null
              }`}
              key={page.slug}
            >
              <Link
                className={styles.sidemenulink}
                href={`/dashboard/[slug]`}
                as={`/dashboard/${page.slug}`}
              >
                <Image src={page.icon} alt="icon" />
                <span>{page.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}

export default SideNavigation
