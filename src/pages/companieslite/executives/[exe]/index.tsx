// pages/onboarding/role/[role].tsx
import React from 'react'
import { useRouter } from 'next/router'
import CSUIT from '../../../../Companydashboard/dashboard/Csuit'
import { useRemoveBodyBorder } from '../../../../Components/Common/Methods'

const ExecutivePage = () => {
  const router = useRouter()
  const { exe } = router.query
console.log(exe)
  //removing border
  useRemoveBodyBorder()



  return <div><CSUIT /></div>
}

export default ExecutivePage
