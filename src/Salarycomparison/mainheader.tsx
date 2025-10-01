// components/DashboardLayout/Header.js
import React from 'react'
import Image from 'next/image'
import styles from '../Components/DashboardLayout/navbarCustom/navbarCustom.module.scss'
import NavbarLogo from '../../public/images/svg/mobile-logo.svg'
import Link from 'next/link'
import { showToast, useWindowSize } from '../Components/Common/Methods'
import { CommonContext } from '../Components/Common/GlobalContext'
import { useRouter } from 'next/router'
import { authLogout } from '../pages/api/auth'

import { OverlayTrigger, Popover, Tooltip } from 'react-bootstrap'

const MainHeader = ({}) => {
  const { width } = useWindowSize()
  const router = useRouter()
  const isSalaryPage = router.pathname === '/salarycomparison'
  const isDesktop = width >= 768
  const [isOpen, setIsOpen] = React.useState(false)
  const { setUserLoggedIn } = React.useContext(CommonContext)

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
const whyActualizedPopover = (
  <Popover id="why-actualized-popover" className="custom-popover">
    <Popover.Body>
      Join Actualized for free to access C-Suite opportunities effortlessly,
      while staying current with the latest salary and performance data.
    </Popover.Body>
  </Popover>
)
  return (
    <header
      className={`${
        isSalaryPage ? `${styles.headersticky} m-0` : styles.headersticky
      } act-sideexpand`}
    >
      <div className={`${styles['act-navbarcustom']}`}>
        <div className={styles.logoContainer}>
          <Link href="/">
            <Image
              height={44}
              width={185}
              src={NavbarLogo}
              alt="Logo"
              className={`${styles['act-logo']}`}
            />
          </Link>
        </div>

        <div className={`${styles['act-text-btn']}`}>
          <OverlayTrigger
            placement="bottom"
            delay={{ show: 250, hide: 250 }}
            overlay={
              <Tooltip id="why-actualized-tooltip"className="comparisonTooltip">
                Join Actualized for free to access C-Suite opportunities
                effortlessly, while staying current with the latest salary and
                performance data.
              </Tooltip>
            }
          >
            <span
              className="mt-3 text-primary fw-semibold"
              style={{ cursor: 'pointer' }}
            >
              Why Actualized?
            </span>
          </OverlayTrigger>

          <button className="act-btn act-btn-primary fs-14">
            Join Actualized today!
          </button>
        </div>
      </div>
    </header>
  )
}

export default MainHeader
