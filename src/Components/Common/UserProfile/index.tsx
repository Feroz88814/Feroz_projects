import React, { useState, useEffect } from 'react'
import { CommonContext } from '../../../Components/Common/GlobalContext'
import { useRouter } from 'next/router'
import UserInfo from '../../../Components/Common/UserInfo'
import styles from '../../../Components/Common/UserProfile/Userprofile.module.scss'
import { showToast } from '../../../Components/Common/Methods'

const UserProfile = () => {
  const { userLoggedIn, setUserLoggedIn } = React.useContext(CommonContext)
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()
  const handleLogout = () => {
    setUserLoggedIn(false)
    if (typeof window !== 'undefined') {
      localStorage.removeItem('actu_token')
      localStorage.removeItem('userDetails')
      localStorage.clear()
    }
    showToast('Logged out successfully')
  }
  const [user, setUser] = useState<any>(null)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const userDetails: any = localStorage.getItem('userDetails')
      setUser(JSON.parse(userDetails))
    }
  }, [])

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
                name={
                  user?.first_name +
                  (user?.last_name ? ' ' + user?.last_name : '')
                }
                image={user?.user_profile}
                role={user?.user_type}
              />
            </div>
            {isOpen && (
              <ul className={styles.user_profile}>
                <li
                  onClick={() => router.push('/executive-dashboard/dashboard')}
                >
                  Dashboard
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
export default UserProfile
