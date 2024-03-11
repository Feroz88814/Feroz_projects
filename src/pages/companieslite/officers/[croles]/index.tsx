// pages/onboarding/role/[role].tsx
import React from 'react'
import { useRouter } from 'next/router'
import CFO from '../../../../Companydashboard/dashboard/Csuit/CFO'
import CHRO from '../../../../Companydashboard/dashboard/Csuit/CFO'
import { useRemoveBodyBorder } from '../../../../Components/Common/Methods'

const RolesPage = () => {
  const router = useRouter()
  const { croles } = router.query

  //removing border
  useRemoveBodyBorder()

  const renderRoleSpecificComponents = () => {
    switch (croles) {
      case 'CFO':
        return <CFO />
      case 'CHRO':
        return <CHRO />

      default:
        return <p>Invalid role</p>
    }
  }

  return <div>{renderRoleSpecificComponents()}</div>
}

export default RolesPage
