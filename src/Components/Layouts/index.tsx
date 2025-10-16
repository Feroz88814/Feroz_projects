// import dynamic from "next/dynamic";
import React, { ReactNode, useEffect } from 'react'
import { useRouter } from 'next/router'
import Header from './Header'
import Footer from './Footer'
// const Header = dynamic(() => import("./Header"));
// const NavBar = dynamic(() => import("./NavBar"));
// import styles from "../Layouts/Header/header.module.scss";
// import { Button } from "react-bootstrap";
interface Props {
  children?: ReactNode
  sessions?: any
}

export const Layout = ({ children }: Props) => {
  const router = useRouter()
  const routesWithoutHeaderAndFooter = [
    '/login',
    '/forgotPassword',
    '/registration',
    '/onboarding',
    '/comingSoon',
    '/styleguide',
    '/executive-dashboard',
    '/companies/buildcompany',
    '/companies/login',
    '/buildprofile',
    '/jobPreference',
    '/myaccount',
    '/executives/account',
    '/buildprofile',
    '/companieslite',
    '/companies/forgotPassword',
    '/feedback',
    '/salarycomparison',
    '/salary-report',
  ]
  const hideHeaderAndFooter = routesWithoutHeaderAndFooter.some((route) =>
    router.pathname.startsWith(route),
  )

  useEffect(() => {
    console.log('Current Route:', router.pathname)
  }, [router.pathname])

  // const [isHover, setIsHover] = useState(false);
  // const path = router.pathname;
  return (
    <>
      {!hideHeaderAndFooter && <Header />}
      <div className="main-wrapper">{children}</div>
      {!hideHeaderAndFooter && <Footer />}
    </>
  )
}
