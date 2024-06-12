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
import { getNews } from '../pages/api/companiesLite'

interface DashboardLayoutProps {
  otherProps?: any
  children?: ReactNode
}

const acquireTalentSlugs = [
  'currentsearch',
  'dashboard',
  'officers/c-suite-executive',
  'executive',
  'executives/CSuiteLeader',
  'executives/CLevelSuccessor',
]

const Companydashboard: React.FC<DashboardLayoutProps> = ({
  otherProps,
  children,
}) => {
  const [user, setUser] = useState<any>(null)
  const [newMsg, setnewMsg] = useState<any>()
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
  }, [router])

  useRemoveBodyBorder()

  useEffect(() => {
    getNews()
      .then((res) => {
        const notify = res.data.data?.filter(
          (va: any) => va.read_status === false,
        )
        setnewMsg(notify?.length)
      })
      .catch((err) => console.log(err.message))
  }, [otherProps])

  const allPages = [
    {
      icon: dashboardIcon,
      name: 'Acquire Talent',
      slug: 'dashboard',
      details: '',
    },
    {
      icon: portfolioIcon,
      name: 'Portfolio',
      slug: 'portfolio',
      details: '',
    },
    {
      icon: newsIcon,
      name: 'News',
      slug: 'news',
      details: otherProps || newMsg,
    },
    {
      icon: accounts,
      name: 'My Account',
      slug: 'account',
      details: '',
    },
  ]

  const navbarCustomProps: NavbarCustomProps = {
    authorName,
    authorDesignation,
    crole,
    profileimg,
  }

  // Extract the relevant part of the current path for comparison
  const currentPath = router.asPath.replace('/companieslite/', '')

  // Check if the current path matches any of the acquireTalentSlugs
  const shouldShowAcquireTalent = acquireTalentSlugs.some((slug) =>
    currentPath.includes(slug),
  )

  const dashboardPages = allPages.map((page) => {
    if (page.name === 'Acquire Talent' && shouldShowAcquireTalent) {
      return { ...page, slug: currentPath }
    }
    return page
  })

  console.log(newMsg, 'currentPath')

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
