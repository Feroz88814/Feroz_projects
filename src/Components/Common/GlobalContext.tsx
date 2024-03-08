import React from 'react'
export const CommonContext = React.createContext<any>({})

const GlobalContext = ({ children }: { children: React.ReactNode }) => {
  const [userLoggedIn, setUserLoggedIn] = React.useState(false)
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('actu_token')
      setUserLoggedIn(!!token)
    }
  }, [])

  return (
    <CommonContext.Provider value={{ userLoggedIn, setUserLoggedIn }}>
      {children}
    </CommonContext.Provider>
  )
}

export default GlobalContext
