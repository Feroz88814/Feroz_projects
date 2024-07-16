import React, { useState, useEffect } from 'react'
import { CommonContext } from '../GlobalContext'
import { useRouter } from 'next/router'
import UserInfo from '../UserInfo'
import styles from './Userprofile.module.scss'
import { CapitalizeFirstLetter, showToast } from '../Methods'
import { authLogout } from '../../../pages/api/auth'
import { getUserType } from '../../../pages/api/onboarding'

const UserProfile = ({ role }: any) => {
  const { userLoggedIn, setUserLoggedIn } = React.useContext(CommonContext)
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
  const userRole: any = typeof window !== 'undefined' ? getUserType('user') : ''

  const userType =
    userRole !== 'CEO' ? userRole?.match(/\((.*?)\)/)?.[1] : 'CEO'
  const [user, setUser] = useState<any>(null)

  const myRole = user?.user_type === 'CLevelSuccessor' ? user.user_role : ''
  console.log('raj', role)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('actu_token')
      const userDetails: any = localStorage.getItem('userDetails')
      setUserLoggedIn(!!token && !!userDetails)
      if (userDetails === 'undefined') {
        localStorage.removeItem('userDetails')
        localStorage.removeItem('actu_token')
        return
      } else if (typeof userDetails !== 'undefined')
        setUser({
          ...JSON.parse(userDetails),
          UserRole: myRole || userType, // Adding UserRole to the user object
        })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router, userRole, myRole])

  const role1 = user?.user_role
    ? typeof user?.user_role === 'object'
      ? user?.user_role[0].match(/\((.*?)\)/)
      : user?.user_role?.match(/\((.*?)\)/)
    : ''
  const authorDesignation =
    user?.user_type === 'CEO' ? 'CEO' : role1 ? role1?.[1] : user?.user_role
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
                  (CapitalizeFirstLetter(user?.last_name)
                    ? ' ' + CapitalizeFirstLetter(user?.last_name)
                    : '')
                }
                image={user?.user_profile}
                role={user?.UserRole || authorDesignation}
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
