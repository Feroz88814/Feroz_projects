import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { showToast } from './Methods'

export const Gatekeeper = ({ children }: any) => {
  const router = useRouter()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkAuthentication = async () => {
      const checkLoginToken = localStorage.getItem('actu_token')
      const checkUserDetails = localStorage.getItem('userDetails')
      const isAuthenticated = checkLoginToken && checkUserDetails ? true : false
      console.log(
        isAuthenticated,
        'isAuthenticatedisAuthenticatedisAuthenticated',
      )
      setIsLoggedIn(isAuthenticated)
      setLoading(false)
    }
    checkAuthentication()
  }, [])

  if (loading) return <div>Loading...</div>
  // Redirect to login page if not logged in
  if (!isLoggedIn) {
    localStorage.clear()
    showToast('Session Expired. Please log in again..', 'error')

    router.push('/companies/login')
    return null
  }
  // Render children if logged in
  return <>{children}</>
}
