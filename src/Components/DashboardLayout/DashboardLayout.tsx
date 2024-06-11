import React, { ReactNode, useEffect, useState } from 'react'
// import SideNavigation from './SideNavigation';
import styles from '../../Components/DashboardLayout/dashboardLayout.module.scss'
import SideNavigation from './SideNavigation'
import NavbarCustom from './navbarCustom'
import {
  CapitalizeFirstLetter,
  useRemoveBodyBorder,
  useWindowSize,
} from '../Common/Methods'
import dashboardIcon from '../../../public/images/svg/dashboard/dashboard.svg'
// import insightsIcon from '../../../public/images/svg/dashboard/insights.svg'
import newsIcon from '../../../public/images/svg/dashboard/news.svg'
import portfolioIcon from '../../../public/images/svg/dashboard/portfolio.svg'
import jobsIcon from '../../../public/images/svg/dashboard/jobs.svg'
import accounts from '../../../public/images/svg/dashboard/accounts.svg'

interface DashboardLayoutProps {
  otherProps?: any
  children?: ReactNode
}

export interface NavbarCustomProps {
  authorName: string
  authorDesignation: string
  companyName?: string
  crole: string
  profileimg?: any
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  otherProps,
  children,
}) => {
  const { width } = useWindowSize()

  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold
  const dashboardPages = [
    { icon: dashboardIcon, name: 'Dashboard', slug: 'dashboard', details: '' },
    {
      icon: newsIcon,
      name: 'News',
      slug: 'news',
      disabled: false,
      details: otherProps,
    },
    {
      icon: portfolioIcon,
      name: 'Portfolio',
      slug: 'portfolio',
      disabled: false,
      details: '',
    },
    {
      icon: jobsIcon,
      name: 'Jobs',
      slug: 'jobs',
      disabled: false,
      details: '',
    },
    {
      icon: accounts,
      name: 'My Account',
      slug: 'account',
      disabled: false,
      details: '',
    },
  ]
  useRemoveBodyBorder()
  const [user, setUser] = useState<any>(null)
  const authorName =
    (user &&
      CapitalizeFirstLetter(user?.first_name) +
        (user?.last_name
          ? ' ' + CapitalizeFirstLetter(user?.last_name)
          : '')) ||
    'John Doe'
  const role = user?.user_role
    ? typeof user?.user_role === 'object'
      ? user?.user_role[0].match(/\((.*?)\)/)
      : user?.user_role?.match(/\((.*?)\)/)
    : ''
  const authorDesignation =
    user?.user_type === 'CEO' ? 'CEO' : role ? role?.[1] : user?.user_role
  const companyName = user?.company_name
  const crole = 'dashboard'
  const profileimg = user?.user_profile

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const userDetails: any = localStorage.getItem('userDetails')
      setUser(JSON.parse(userDetails))
    }
  }, [])

  const navbarCustomProps: NavbarCustomProps = {
    authorName,
    authorDesignation,
    companyName,
    crole,
    profileimg,
  }

  return (
    <div className={styles.act_dashboardwraper}>
      <NavbarCustom {...navbarCustomProps} />
      <SideNavigation
        pages={
          isDesktop
            ? dashboardPages
            : dashboardPages.filter((page) => page.slug !== 'insights')
        }
        module="executive-dashboard"
      />
      <div className={`${styles.act_dashboard_contentpage} act-sideexpand`}>
        {children}
      </div>
    </div>
  )
}

export default DashboardLayout
