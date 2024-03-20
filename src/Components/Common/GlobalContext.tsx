import { useRouter } from 'next/router'
import React from 'react'
export const CommonContext = React.createContext<any>({})

const GlobalContext = ({ children }: { children: React.ReactNode }) => {
  const [userLoggedIn, setUserLoggedIn] = React.useState(false)
  const router = useRouter()
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('actu_token')
      const userDetails = localStorage.getItem('userDetails')
      setUserLoggedIn(!!token && !!userDetails)
    }
  }, [router.pathname])

  return (
    <CommonContext.Provider value={{ userLoggedIn, setUserLoggedIn }}>
      {children}
    </CommonContext.Provider>
  )
}

export default GlobalContext
