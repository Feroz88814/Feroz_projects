// components/Header.tsx
import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Image from 'next/image'
import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'
import styles from './header.module.scss'
import { usePathname } from 'next/navigation'
import logoImg from '../../../../public/images/svg/mobile-logo.svg'
import ScrollUp from '../../ScrollUp'
import {
  CapitalizeFirstLetter,
  showToast,
  useWindowSize,
} from '../../Common/Methods'
import { CommonContext } from '../../Common/GlobalContext'
import UserInfo from '../../Common/UserInfo'
import Logo from './Logo'
import { authLogout } from '../../../pages/api/auth'

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [prevScrollPos, setPrevScrollPos] = useState(0)
  const [collapseOpen, setCollapseOpen] = useState(false)
  const [addHeaderClass, setAddHeaderClass] = useState(false)
  const [isMobileOverlayVisible, setIsMobileOverlayVisible] = useState(false)
  const pathname = usePathname()
  const videoLessPages = ['/terms-conditions', '/privacy-policy', '/contact']
  const scrollOffsetToShowBgWhite = 100

  const router = useRouter()

  const handleLogin = () => {
    setCollapseOpen(false)
    const loginPath = pathname === '/companies' ? '/companies/login' : '/login'
    router.push(loginPath)
  }

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY
      setIsScrolled(currentScrollPos > 0 && currentScrollPos > prevScrollPos)
      setPrevScrollPos(currentScrollPos)

      setAddHeaderClass(currentScrollPos > scrollOffsetToShowBgWhite)
    }
    // Attach the scroll event listener
    window.addEventListener('scroll', handleScroll)
    // Detach the scroll event listener on component unmount
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [prevScrollPos])

  const handleToggle = () => {
    setCollapseOpen(!collapseOpen)
  }
  const handleClose = () => {
    setCollapseOpen(false)
  }

  useEffect(() => {
    if (collapseOpen) {
      document.body.classList.add(styles.bodyoverflow)
    } else {
      document.body.classList.remove(styles.bodyoverflow)
    }
  }, [collapseOpen])

  // only for mobile
  const { width } = useWindowSize()
  const isMobile = width < 768
  const { userLoggedIn, setUserLoggedIn, userDetails } =
    React.useContext(CommonContext)

  useEffect(() => {
    if (isMobile && styles.bodyoverflow) {
      setIsMobileOverlayVisible(true)
    } else {
      setIsMobileOverlayVisible(false)
    }
  }, [isMobile])

  const handleLogout = async () => {
    setUserLoggedIn(false)
    const logout = await authLogout()
    if (logout) {
      showToast('Logged out successfully', 'success')
      router.push('/')
    } else {
      showToast('Some things went wrong')
    }
  }

  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const userDetails: any = localStorage.getItem('userDetails')
      if (userDetails === 'undefined') {
        localStorage.removeItem('userDetails')
        localStorage.removeItem('actu_token')
        return
      } else if (typeof userDetails !== 'undefined')
        setUser(JSON.parse(userDetails))
    }
  }, [])

  const [isOpen, setIsOpen] = useState(false)
  const userType =
    user?.user_role !== 'CEO' ? user?.user_role?.match(/\((.*?)\)/)?.[1] : 'CEO'
  const myRole = user?.user_type === 'CLevelSuccessor' ? user.user_role : ''
  return (
    <>
      {isMobileOverlayVisible && <div className={styles.mobileoverlay}></div>}
      <header>
        <ScrollUp />
        <Navbar
          expanded={collapseOpen}
          expand="md"
          className={`${styles.header} ${
            isScrolled ? styles.scrolled : 'nav-up'
          } ${
            isScrolled && prevScrollPos > scrollOffsetToShowBgWhite
              ? styles.bgWhite
              : ''
          } ${
            addHeaderClass || videoLessPages.includes(pathname)
              ? styles.navscrollback
              : ''
          }`}
        >
          <Container>
            <Navbar.Brand className="me-0" href="/">
              <Logo />
            </Navbar.Brand>
            <Navbar.Toggle onClick={handleToggle}>
              <svg
                className={styles.ham_icon}
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M3 12H21M3 6H21M3 18H15"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Navbar.Toggle>
            <Navbar.Collapse
              className={`${styles.menu} ${
                collapseOpen ? styles.show : styles.hide
              }`}
            >
              <div className={`${styles.act_headerlogo} d-flex d-md-none`}>
                <Image src={logoImg} alt="Brand logo" />
                <svg
                  onClick={handleClose}
                  className={styles.act_closebtn}
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M17 7L7 17M7 7L17 17"
                    stroke="black"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
              <Nav className={`${styles.act_navlist} mx-md-auto`}>
                <Nav.Link
                  className={`${styles.act_navlink} act-navlink fs-18  ${
                    pathname === '/executives' ? styles.active : ''
                  }`}
                  href="/executives"
                >
                  Executives
                </Nav.Link>
                <Nav.Link
                  className={`${styles.act_navlink} act-navlink fs-18  ${
                    pathname === '/companies' ? styles.active : ''
                  }`}
                  href="/companies"
                >
                  Companies
                </Nav.Link>
                <Nav.Link
                  className={`${styles.act_navlink} act-navlink fs-18 `}
                  href="/comingSoon"
                >
                  Boards
                </Nav.Link>
              </Nav>
              <div className={styles.mContainer}>
                {!isMobile && userLoggedIn ? (
                  <div className={styles.profile_info}>
                    <div
                      className="position-relative"
                      onMouseEnter={() => setIsOpen(true)}
                      onMouseLeave={() => setIsOpen(false)}
                    >
                      <div className={styles.user}>
                        {userDetails?.company_id ? (
                          <UserInfo
                            name={user?.company_name}
                            image={user?.user_profile}
                            role={user?.designation}
                          />
                        ) : (
                          <UserInfo
                            name={
                              CapitalizeFirstLetter(user?.first_name) +
                              (user?.last_name
                                ? ' ' + CapitalizeFirstLetter(user?.last_name)
                                : '')
                            }
                            image={user?.user_profile}
                            role={userType || myRole}
                          />
                        )}
                        {/* <UserInfo
                          name={
                            user?.first_name +
                            (user?.last_name ? ' ' + user?.last_name : '')
                          }
                          image={user?.user_profile}
                          role={userType || myRole}
                        /> */}
                      </div>
                      {isOpen && (
                        <ul>
                          <li
                            onClick={() =>
                              router.push(
                                `/${
                                  userDetails?.company_id
                                    ? 'companieslite'
                                    : 'executive-dashboard'
                                }/dashboard`,
                              )
                            }
                          >
                            Dashboard
                          </li>
                          <li onClick={handleLogout}>Logout</li>
                        </ul>
                      )}
                    </div>
                  </div>
                ) : (
                  <button
                    className={`${styles.act_navbtn} ${
                      addHeaderClass || videoLessPages.includes(pathname)
                        ? styles.scroll_down
                        : ''
                    } act-btn act-btn-default act-btn--sm`}
                    onClick={userLoggedIn ? handleLogout : handleLogin}
                  >
                    {userLoggedIn ? 'Logout' : 'Login'}
                  </button>
                )}
              </div>
            </Navbar.Collapse>
          </Container>
        </Navbar>
      </header>
    </>
  )
}

export default Header
