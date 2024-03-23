import React, { useState, useEffect } from 'react'
//import { CommonContext } from '../GlobalContext'
import { useRouter } from 'next/router'
import UserInfo from '../UserInfo'
import styles from './Userprofile.module.scss'
import { showToast } from '../Methods'
import { authLogout } from '../../../pages/api/auth'

const CompanyProfile = () => {
  //const { userLoggedIn, setUserLoggedIn } = (React.useContext(CommonContext))
  const [userLoggedIn, setUserLoggedIn] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()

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
    const token = localStorage.getItem('actu_token')
    const userDetails: any = localStorage.getItem('userDetails')
    setUser(userDetails ? JSON.parse(userDetails) : '')
    setUserLoggedIn(token && userDetails ? true : false)
  }, [router])

  console.log(userLoggedIn, 'userLoggedIn')
  return (
    <div className={styles.mContainer}>
      {userLoggedIn && (
        <div className={styles.profile_info}>
          <div
            className="position-relative"
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
          >
            <div className={styles.user}>
              <UserInfo
                name={user?.company_name}
                image={user?.user_profile}
                role={user?.designation}
              />
            </div>
            {isOpen && (
              <ul className={styles.user_profile}>
                <li
                  onClick={() => router.push('/executive-dashboard/dashboard')}
                >
                  Portfolio
                </li>
                <li onClick={handleLogout}>Logout</li>
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
export default CompanyProfile
