// components/RouteGuard.tsx
import React, { useEffect, useState, useContext } from 'react'
import { useRouter } from 'next/router'
import { CommonContext } from '../../Components/Common/GlobalContext'
import { usePathname } from 'next/navigation'

const RouteGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const router = useRouter()
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [isChecking, setIsChecking] = useState(true)

  // Move useContext outside of useEffect
  const { userLoggedIn } = useContext(CommonContext)

   const pathname = usePathname()

  const userType = pathname.split('/')[1]

  useEffect(() => {
    const checkAccessAndRedirect = () => {
      const isExistingUser = userLoggedIn

      // PERMANENT ACCESS: User has a valid salary comparison ID
      const salaryCompId = localStorage.getItem('salaryCompId')

      if (salaryCompId) {
        console.log('✅ Access granted: Valid salaryCompId found')
        return true
      }

      // TEMPORARY ACCESS: User just completed payment
      const hasPaymentFlags =
        sessionStorage.getItem('redirectedFromPayment') ||
        document.cookie.includes('paymentSuccess')

      if (hasPaymentFlags) {
        console.log('✅ Access granted: Payment flags present')
        return true
      }

      if (isExistingUser && userType === 'executive-dashboard') {
        router.replace('/executive-dashboard/salarycomparison')
      } else if (isExistingUser && userType === 'companieslite') {
        router.replace('/companieslite/salarycomparison')
      } else {
        router.replace('/salarycomparison')
      }

      return false
    }

    const authorized = checkAccessAndRedirect()
    setIsAuthorized(authorized)
    setIsChecking(false)
  }, [router, userLoggedIn, userType])

  if (isChecking) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Checking access...</span>
        </div>
      </div>
    )
  }

  if (!isAuthorized) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Redirecting...</span>
        </div>
      </div>
    )
  }

  return <>{children}</>
}

export default RouteGuard
