// components/dashboard/SideNavigation.js
import React, { useEffect, useState } from 'react'
// import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/router'
import styles from '../SideNavigation/sidenavigation.module.scss'
import backarrowIcon from '../../../../public/images/svg/dashboard/double-arrow.svg'
import logoutIcon from '../../../../public/images/svg/dashboard/logout.svg'
import { showToast, useWindowSize } from '../../Common/Methods'
import { authLogout } from '../../../pages/api/auth'
import ToolTip from '../../Common/ToolTip'
import RedbackD from '../../../../public/images/redback_logo.png'
import RedbackM from '../../../../public/images/redbackM.png'
interface Page {
  icon: string
  name: string
  slug: string
  disabled?: boolean
}

interface SideNavigationProps {
  pages: Page[]
  module: string
}

const SideNavigation: React.FC<SideNavigationProps> = ({ pages, module }) => {
  const { width } = useWindowSize()
  const [isExpanded, setExpanded] = useState(false)
  const router = useRouter()

  const isDesktop = width >= 768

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

  const handleLogout = async () => {
    const logout = await authLogout()
    if (logout) {
      router.push('/')
      showToast('Logged out successfully', 'success')
    } else {
      showToast('Some things went wrong')
    }
  }

  return (
    <div
      className={`${styles['act-leftside-menu']} ${
        isExpanded ? styles['act-expanedMenu'] : null
      } act-gb-dashboard`}
    >
      {isDesktop && (
        <div
          className={`${styles['act-leftside-back']}`}
          onClick={handleExpandToggle}
        >
          <Image height={18} width={18} src={backarrowIcon} alt="back arrow" />
        </div>
      )}
      <nav>
        <ul className={styles.sidemenu_list}>
          {pages.map((page) => (
            <li
              style={{ width: width < 768 ? `${100 / pages.length}%` : 'auto' }}
              className={`${styles.sidemenu_list__item} ${
                router.asPath === `/${module}/${page.slug}`
                  ? styles.active
                  : null
              } ${page.disabled ? styles.disabled : null}`}
              key={page.slug}
            >
              <div
                className={`${styles.sidemenulink} fs-18`}
                onClick={() => router.push(`/${module}/${page.slug}`)}
              >
                {width < 768 ? (
                  <Image src={page.icon} alt="icon" />
                ) : (
                  <ToolTip title={page.name}>
                    <Image src={page.icon} alt="icon" />
                  </ToolTip>
                )}
                <span>{page.name}</span>
              </div>
            </li>
          ))}
        </ul>
      </nav>
      {module === 'companieslite' && isDesktop && (
        <div className="d-flex justify-content-center">
          {isExpanded ? (
            <Image height={60} width={209} src={RedbackD} alt="RedbackD logo" />
          ) : (
            <Image
              height={64}
              width={64}
              src={RedbackM}
              alt="RedbackM logo"
              style={{ borderRadius: '9px' }}
            />
          )}
        </div>
      )}

      {isDesktop && (
        <div className={styles['act-logout']} onClick={handleLogout}>
          <ToolTip title="Logout">
            <Image height={22} width={22} src={logoutIcon} alt="back arrow" />
          </ToolTip>
          <span>Logout</span>
        </div>
      )}
    </div>
  )
}

export default SideNavigation
