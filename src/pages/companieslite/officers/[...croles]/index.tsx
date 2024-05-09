import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import CFO from '../../../../Companydashboard/dashboard/Csuit/CFO'
import { useRemoveBodyBorder } from '../../../../Components/Common/Methods'

const RolesPage = () => {
  const router = useRouter()
  const { userData } = router.query
  const [userDataObj, setUserDataObj] = useState(null)
console.log('raj',userData)
  useEffect(() => {
    if (userData) {
      try {
        const userDataString = Array.isArray(userData)
          ? userData.join(',')
          : userData.toString()
        const parsedUserData = JSON.parse(userDataString)
        setUserDataObj(parsedUserData)
      } catch (error) {
        console.error('Error parsing userData:', error)
      }
    } else router.push('/companieslite/currentsearch')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userData])

  useRemoveBodyBorder()

  return <CFO userData={userDataObj} />
}

export default RolesPage
