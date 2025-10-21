import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/router'
import styles from '../SideNavigation/sidenavigation.module.scss'
import backarrowIcon from '../../../../public/images/svg/dashboard/double-arrow.svg'
import logoutIcon from '../../../../public/images/svg/dashboard/logout.svg'
import { showToast, useWindowSize } from '../../Common/Methods'
import { authLogout } from '../../../pages/api/auth'
import ToolTip from '../../Common/ToolTip'
import { getPortfolio } from '../../../pages/api/companiesLite'
import defaultCompanyLogo from '../../../../public/images/company_logo.jpg'
import { useDispatch } from 'react-redux';
import { setSidebarExpanded } from '../../../stores/slices/sidebarSlice';
interface Page {
  icon: string
  name: string
  slug: string
  disabled?: boolean
  details?: any
}

interface SideNavigationProps {
  pages: Page[]
  module: string
}

const SideNavigation: React.FC<SideNavigationProps> = ({ pages, module }) => {
  const { width } = useWindowSize()
  const [isExpanded, setExpanded] = useState(false)
  const router = useRouter()
  const dispatch = useDispatch();
  const isDesktop = width >= 768

  const handleExpandToggle = () => {
    const newExpandedState = !isExpanded;
    setExpanded(newExpandedState);
    dispatch(setSidebarExpanded(newExpandedState));
  };

  useEffect(() => {
    if (isExpanded) {
      document.body.classList.add('act-sidebar-enable')
      window.scrollBy({ top: 100, behavior: 'auto' })
    } else {
      document.body.classList.remove('act-sidebar-enable')
      window.scrollBy({ top: -100, behavior: 'auto' })
    }

    return () => {
      document.body.classList.remove('act-sidebar-enable')
    }
  }, [isExpanded])

  const [companyImg, setCompanyImg] = useState()

  useEffect(() => {
    if (module === 'companieslite') {
      getPortfolio()
        .then((res: any) => {
          setCompanyImg(res?.data?.data?.[0]?.company_logo)
        })
        .catch((err) => showToast(err.message))
    }
  }, [module])

  const handleLogout = async () => {
    const logout = await authLogout()
    if (logout) {
      router.push(module === 'companieslite' ? '/companies' : '/')
      showToast('Logged out successfully', 'success')
    } else {
      showToast('Some things went wrong')
    }
  }

  const handlePageClick = (slug: string) => {
    router.push(`/${module}/${slug}`)
    setExpanded(false)
  }

  return (
    <div
      className={`${styles['act-leftside-menu']} ${
        isExpanded ? styles['act-expanedMenu'] : ''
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
              style={{ width: width < 768 ? `25%` : 'auto' }}
              className={`${styles.sidemenu_list__item} ${
                router.asPath === `/${module}/${page.slug}`
                  ? styles.active
                  : null
              } ${page.disabled ? styles.disabled : null}`}
              key={page.slug}
            >
              <div
                className={`${styles.sidemenulink} fs-18`}
                onClick={() => handlePageClick(page.slug)}
              >
                {width < 768 ||
                isExpanded ||
                router.asPath === `/${module}/${page.slug}` ? (
                  <>
                    <Image src={page.icon} alt="icon" />
                    {page.name === 'News' && page.details > 0 && (
                      <div className={`${styles['act-notification']}`}>
                        <span
                          className={`${styles['badge-act-notification']} badge badge-danger`}
                        >
                          {page.details}
                        </span>
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    {/* <ToolTip title={page.name}> */}
                    <Image src={page.icon} alt="icon dfdf" />
                    {/* </ToolTip> */}
                    {page.name === 'News' && page.details > 0 && (
                      <div className={`${styles['act-notification']}`}>
                        <span
                          className={`${styles['badge-act-notification']} badge badge-danger`}
                        >
                          {page.details}
                        </span>
                      </div>
                    )}
                  </>
                )}
                {(isExpanded || !isDesktop) && (
                  <span style={{ whiteSpace: 'pre' }}>{page.name}</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </nav>
      {module === 'companieslite' && isDesktop && (
        <div className="d-flex justify-content-center">
          <Image
            height={64}
            width={64}
            src={companyImg || defaultCompanyLogo}
            alt="company logo"
            style={{ borderRadius: '9px' }}
          />
        </div>
      )}

      {isDesktop && (
        <div className={styles['act-logout']} onClick={handleLogout}>
          <ToolTip title="Logout">
            <Image
              height={22}
              width={22}
              src={logoutIcon}
              alt="back arrow"
              unoptimized
            />
          </ToolTip>
          <span>Logout</span>
        </div>
      )}
    </div>
  )
}

export default SideNavigation
