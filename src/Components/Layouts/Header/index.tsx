// components/Header.tsx
import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Image from 'next/image'
// import Button from 'react-bootstrap/Button'
import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'
import styles from './header.module.scss'
import { usePathname } from 'next/navigation'
import logoImg from '../../../../public/images/svg/mobile-logo.svg'
import ScrollUp from '../../ScrollUp'
import { useWindowSize } from '../../Common/Methods'
import { CommonContext } from '../../Common/GlobalContext'

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [prevScrollPos, setPrevScrollPos] = useState(0)
  const [collapseOpen, setCollapseOpen] = useState(false)
  const [addHeaderClass, setAddHeaderClass] = useState(false)
  const [isMobileOverlayVisible, setIsMobileOverlayVisible] = useState(false)
  const pathname = usePathname()
  const videoLessPages = ['/terms-conditions', '/contact']
  const scrollOffsetToShowBgWhite = 100

  const router = useRouter()
  //const currentUrlPath = router.pathname
  const handleLogin = () => {
    setCollapseOpen(false)
    router.push('/login')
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
  const mobileThreshold = 768
  const isMobile = width < mobileThreshold
  const { userLoggedIn, setUserLoggedIn } = React.useContext(CommonContext)

  useEffect(() => {
    if (isMobile && styles.bodyoverflow) {
      setIsMobileOverlayVisible(true)
    } else {
      setIsMobileOverlayVisible(false)
    }
  }, [isMobile])

  const handleLogout = () => {
    setUserLoggedIn(false)
    if (typeof window !== 'undefined') {
      localStorage.removeItem('actu_token')
      localStorage.removeItem('userDetails')
      sessionStorage.clear()
    }
  }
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
              <svg
                viewBox="0 0 185 45"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={styles.act_brandlogo}
                width={185}
                height={44}
              >
                <path
                  d="M57.6091 13.2559L50.2432 30.7218H53.1234L57.8298 17.8138L62.34 30.7218H64.9751L58.222 13.2559H57.6091Z"
                  className={styles.logoPath}
                  fill="white"
                />
                <path
                  d="M117.248 13.2559L109.882 30.7218H112.762L117.468 17.8138L121.979 30.7218H124.614L117.873 13.2559H117.248Z"
                  className={styles.logoPath}
                  fill="white"
                />
                <path
                  d="M79.9033 15.5525H85.6392V30.7216H88.066V15.5525H93.9244V13.4111H79.9033V15.5525Z"
                  className={styles.logoPath}
                  fill="white"
                />
                <path
                  d="M129.014 13.4834H126.587V28.7003V30.7221H129.014H136.968V28.7003H129.014V13.4834Z"
                  className={styles.logoPath}
                  fill="white"
                />
                <path
                  d="M159.556 13.4834V15.6248V20.4698V22.2882V28.7003V30.7221V30.8417H170.072V28.7003H161.983V22.2882H167.707V20.4698H161.983V15.6248H170.072V13.4834H161.983H159.556Z"
                  className={styles.logoPath}
                  fill="white"
                />
                <path
                  d="M141.772 13.4834H139.346V30.7101H141.772V13.4834Z"
                  className={styles.logoPath}
                  fill="white"
                />
                <path
                  d="M73.8366 28.7602C72.28 28.7602 70.9441 28.2577 70.0862 27.3605C69.0567 26.2838 68.5419 24.9201 68.4561 23.0897C68.3703 21.3312 68.4193 19.3214 69.4243 17.826C70.1965 16.6776 71.4221 15.8162 72.7825 15.4573C74.2533 15.0745 75.6995 15.3377 77.0722 16.2349L78.3714 14.3567C76.4471 13.0887 74.3023 12.7058 72.1697 13.2681C70.2578 13.7705 68.5419 14.9788 67.4633 16.5938C66.1029 18.6275 66.0294 21.0799 66.1274 23.1974C66.2377 25.578 66.9731 27.4443 68.3826 28.9157C69.694 30.2795 71.6305 31.0331 73.8366 31.0451C75.577 31.0451 77.5625 30.3393 79.0332 29.1908L77.5747 27.4084C76.5207 28.2338 75.0622 28.7602 73.8366 28.7602Z"
                  className={styles.logoPath}
                  fill="white"
                />
                <path
                  d="M105.85 25.8407C105.85 27.4557 104.514 28.7597 102.859 28.7597H101.352C99.6973 28.7597 98.3614 27.4557 98.3614 25.8407V13.4111H96.0327V25.8407C96.0327 28.6998 98.4227 31.0326 101.352 31.0326H102.859C105.789 31.0326 108.179 28.6998 108.179 25.8407V13.4111H105.85V25.8407Z"
                  className={styles.logoPath}
                  fill="white"
                />
                <path
                  d="M156.235 14.273V13.4834H145.376V15.6248H152.963L145.376 30.112V30.7221H156.541V28.7003H148.636L156.235 14.273Z"
                  className={styles.logoPath}
                  fill="white"
                />
                <path
                  d="M176.997 13.1484H172.707V30.758H176.997C181.409 30.758 185 27.2528 185 22.9461V20.9603C185.012 16.6536 181.421 13.1484 176.997 13.1484ZM182.684 22.9461C182.684 25.9967 180.134 28.485 177.009 28.485H175.048V15.4214H177.009C180.134 15.4214 182.684 17.9097 182.684 20.9603V22.9461Z"
                  className={styles.logoPath}
                  fill="white"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M39.5621 36.6855L38.3772 37.8297C37.7274 38.464 36.7208 39.3221 36.1474 39.7574C35.5613 40.1802 34.7076 40.7399 34.2362 41.0135C33.7648 41.2747 32.9748 41.6975 32.4906 41.9338C31.9937 42.1701 31.0254 42.5681 30.3501 42.8292C29.662 43.078 28.5153 43.4138 27.8018 43.5754C27.0755 43.7371 25.9797 43.9361 25.3554 44.0107C24.7183 44.0853 24.1322 44.1475 24.043 44.1475H23.8901V44.0605C23.8901 44.0107 24.3743 42.3691 24.9732 40.3917C25.5593 38.4142 26.0562 36.7726 26.0562 36.7353C26.0562 36.7104 29.0887 36.6855 32.8092 36.6855H39.5621Z"
                  fill="#112C61"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M25.5466 0.122021L17.7743 20.2694L10.002 40.4167H9.95108C9.9256 40.4167 9.68351 40.2675 9.4032 40.0809C9.13563 39.9068 8.5113 39.4342 8.02712 39.0363C7.5302 38.6507 6.68927 37.8797 6.15412 37.3325C5.60624 36.7728 4.8545 35.9147 4.48499 35.4172C4.10275 34.9073 3.56761 34.1735 3.30004 33.7631C3.03247 33.3527 2.54829 32.4946 2.21701 31.8355C1.88574 31.1763 1.4143 30.0819 1.15947 29.3854C0.917385 28.7014 0.624332 27.7687 0.5224 27.3334C0.407727 26.8981 0.254829 26.2141 0.165639 25.8037C0.0509658 25.3062 0 24.0501 0 22.1349C0 20.1699 0.0509658 18.9138 0.165639 18.3417C0.267571 17.8567 0.458693 17.0483 0.586107 16.5384C0.726263 16.016 0.917385 15.3818 1.00658 15.1082C1.10851 14.8346 1.29963 14.2998 1.45253 13.9267C1.60542 13.5412 2.01315 12.683 2.36991 12.0114C2.71393 11.3274 3.21085 10.4693 3.46568 10.0838C3.73325 9.69823 4.19194 9.05153 4.51048 8.64112C4.82901 8.23071 5.60624 7.36015 6.23057 6.72588C6.86765 6.07917 7.81051 5.23348 8.32017 4.82307C8.82983 4.4251 9.63254 3.85301 10.104 3.55453C10.5754 3.25605 11.3272 2.82077 11.7859 2.57204C12.2318 2.32331 13.2384 1.87559 14.0156 1.56467C14.7801 1.26619 15.8376 0.893093 16.3728 0.756289C16.8952 0.60705 17.7871 0.408063 18.3477 0.296134C18.9975 0.159331 20.2844 0.0598375 21.9281 0.0225276C23.3296 -0.0147823 24.7184 -0.0023457 25.0115 0.0349642L25.5466 0.122021Z"
                  fill="#112C61"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M29.3691 26.4008C29.3691 26.2391 34.5039 9.87251 34.5804 9.78546C34.6441 9.71084 39.0909 23.5901 39.8936 26.3262C39.9318 26.4506 38.8233 26.4879 34.6568 26.4879C31.7391 26.4879 29.3691 26.4506 29.3691 26.4008Z"
                  fill="#E00301"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M10.002 40.4158L17.7742 20.2684L25.5465 0.121094L26.1454 0.183277C26.4767 0.233023 27.2921 0.3947 27.9674 0.556376C28.63 0.718052 29.6875 1.01653 30.3246 1.24039C30.9489 1.45181 32.0319 1.91197 32.72 2.2602C33.4208 2.60842 34.4783 3.20538 35.0899 3.60335C35.7015 3.98889 36.6189 4.66047 37.1413 5.10819C37.6637 5.54347 38.3007 6.09068 38.5428 6.33941C38.7976 6.57571 39.32 7.12292 39.715 7.5582C40.11 7.99349 40.8235 8.9138 41.3077 9.61025C41.7919 10.3067 42.4417 11.3763 42.773 11.9981C43.0915 12.6075 43.4992 13.478 43.6776 13.9258C43.856 14.361 44.1363 15.2067 44.3147 15.7913C44.4803 16.3633 44.6715 17.01 44.7097 17.2215C44.7607 17.4205 44.8753 18.0672 44.9773 18.6517C45.0919 19.2735 45.1556 20.6415 45.1556 22.0345C45.1556 23.5144 45.0919 24.7954 44.9773 25.5167C44.8626 26.151 44.6715 27.0962 44.5313 27.6185C44.3911 28.1284 44.0981 29.0487 43.8815 29.6581C43.6521 30.2675 43.1425 31.3868 42.7475 32.1454C42.3525 32.9041 41.7664 33.8866 41.4606 34.3218C41.1548 34.7571 40.6197 35.4785 40.2757 35.9013C39.9189 36.3242 39.6131 36.6848 39.6004 36.6848H39.5621H32.8092C29.0887 36.6848 26.0562 36.7097 26.0562 36.7346C26.0562 36.7719 25.5593 38.4135 24.9732 40.3909C24.3743 42.3684 23.8901 44.01 23.8901 44.0597V44.1468H23.699C23.5843 44.1468 22.7816 44.1468 21.9025 44.1468C21.0233 44.1468 19.8893 44.0846 19.3797 44.01C18.8827 43.9354 17.8889 43.7488 17.1754 43.5747C16.4746 43.413 15.468 43.127 14.9456 42.9529C14.436 42.7663 13.3784 42.3186 12.614 41.9579C11.8367 41.5848 10.9321 41.0874 10.6008 40.8511L10.002 40.4158ZM29.369 26.3997C29.369 26.238 34.5038 9.87142 34.5802 9.78436C34.6439 9.70974 39.0907 23.589 39.8934 26.3251C39.9316 26.4495 38.8231 26.4868 34.6567 26.4868C31.7389 26.4868 29.369 26.4495 29.369 26.3997Z"
                  fill="white"
                />
              </svg>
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
              </div>
            </Navbar.Collapse>
          </Container>
        </Navbar>
      </header>
    </>
  )
}

export default Header
