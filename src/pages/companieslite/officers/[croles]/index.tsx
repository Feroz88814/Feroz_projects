// pages/onboarding/role/[role].tsx
import React from 'react'
import { useRouter } from 'next/router'
import CFO from '../../../../Companydashboard/dashboard/Csuit/CFO'

import { useRemoveBodyBorder } from '../../../../Components/Common/Methods'

const RolesPage = () => {
  const router = useRouter()
  const { croles } = router.query
  console.log(croles)
  //removing border
  useRemoveBodyBorder()


  return <div><CFO /></div>
}

export default RolesPage
