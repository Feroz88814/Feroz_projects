import React, { ReactNode, useEffect, useState } from 'react'
import styles from '../Companydashboard/dashboardLayout.module.scss'
import SideNavigation from '../Components/DashboardLayout/SideNavigation'
import NavbarCustom from '../Components/DashboardLayout/navbarCustom'
import { useRemoveBodyBorder } from '../Components/Common/Methods'
import dashboardIcon from '../../public/images/svg/dashboard/dashboard.svg'
import newsIcon from '../../public/images/svg/dashboard/news.svg'
import portfolioIcon from '../../public/images/svg/dashboard/portfolio.svg'
import accounts from '../../public/images/svg/dashboard/accounts.svg'
import { NavbarCustomProps } from '../Components/DashboardLayout/DashboardLayout'
import { useRouter } from 'next/router'

interface DashboardLayoutProps {
  children?: ReactNode
}

const dashboardPages = [
  { icon: dashboardIcon, name: 'Acquire Talent', slug: 'dashboard' },
  { icon: portfolioIcon, name: 'Portfolio', slug: 'portfolio' },
  { icon: newsIcon, name: 'News', slug: 'news' },
  { icon: accounts, name: 'My Account', slug: 'account' },
]

const Companydashboard: React.FC<DashboardLayoutProps> = ({ children }) => {
  const [user, setUser] = useState<any>(null)
  const router = useRouter()
  const authorName = user?.company_name

  const authorDesignation = user?.designation

  const crole = 'companieslite'
  const profileimg = user?.user_profile

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const userDetails: any = localStorage.getItem('userDetails')
      setUser(JSON.parse(userDetails))
    } else {
      router.push('/companies/login')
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
