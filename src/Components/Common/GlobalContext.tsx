import { useRouter } from 'next/router'
import React from 'react'
export const CommonContext = React.createContext<any>({})

const GlobalContext = ({ children }: { children: React.ReactNode }) => {
  const [userLoggedIn, setUserLoggedIn] = React.useState(false)
  const [userDetails, setUserDetails] = React.useState<any>(null)
  const router = useRouter()
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('actu_token')
      const user: any = localStorage.getItem('userDetails')
      if (user && user !== 'undefined') {
        setUserDetails(JSON.parse(user))
      }
      setUserLoggedIn(!!token && !!user)
    }
  }, [router.pathname])

  return (
    <CommonContext.Provider
      value={{ userLoggedIn, setUserLoggedIn, userDetails }}
    >
      {children}
    </CommonContext.Provider>
  )
}

export default GlobalContext
