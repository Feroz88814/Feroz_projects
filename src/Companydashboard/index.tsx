import React, { ReactNode, useEffect, useState } from 'react'
// import SideNavigation from './SideNavigation';
import styles from '../Companydashboard/dashboardLayout.module.scss'
import SideNavigation from '../Components/DashboardLayout/SideNavigation'
import NavbarCustom from '../Components/DashboardLayout/navbarCustom'
import { useRemoveBodyBorder } from '../Components/Common/Methods'
// import AuthorFig from "../../../../public/images/dashboard/admin-profile.png"
import dashboardIcon from '../../public/images/svg/dashboard/dashboard.svg'
import newsIcon from '../../public/images/svg/dashboard/news.svg'
import portfolioIcon from '../../public/images/svg/dashboard/portfolio.svg'
import { NavbarCustomProps } from '../Components/DashboardLayout/DashboardLayout'

interface DashboardLayoutProps {
  children?: ReactNode
}

const dashboardPages = [
  { icon: dashboardIcon, name: 'Acquire Talent', slug: 'dashboard' },
  { icon: portfolioIcon, name: 'Portfolio', slug: 'portfolio' },
  { icon: newsIcon, name: 'News', slug: 'news' },
]
// const authorName = 'Christie Rose'
// const authorDesignation = 'Chief Executive Officer'
// const crole = 'companieslite'
const Companydashboard: React.FC<DashboardLayoutProps> = ({ children }) => {
  const [user, setUser] = useState<any>(null)
  const authorName =
    user?.first_name + (user?.last_name ? user?.last_name : '') || 'John Doe'
  const authorDesignation = user?.user_type || 'Chief Executive Officer'
  const crole = 'dashboard'
  const profileimg = user?.user_profile

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const userDetails: any = localStorage.getItem('userDetails')
      setUser(JSON.parse(userDetails))
    }
  }, [])
  useRemoveBodyBorder()

  const navbarCustomProps: NavbarCustomProps = {
    authorName,
    authorDesignation,
    crole,
    profileimg,
  }

  return (
    <div className={styles.act_dashboardwraper}>
      <NavbarCustom {...navbarCustomProps} />
      <SideNavigation pages={dashboardPages} module="companieslite" />
      <div className={`${styles.act_dashboard_contentpage} act-sideexpand`}>
        {children}
      </div>
    </div>
  )
}

export default Companydashboard
