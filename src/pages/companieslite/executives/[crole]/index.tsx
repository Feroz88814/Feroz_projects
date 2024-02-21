// pages/onboarding/role/[role].tsx
import React from 'react'
import { useRouter } from 'next/router'
import CSUIT from '../../../../Companydashboard/dashboard/Csuit'
import { useRemoveBodyBorder } from '../../../../Components/Common/Methods'

const RolePage = () => {
  const router = useRouter()
  const { crole } = router.query

  //removing border
  useRemoveBodyBorder()

  const renderRoleSpecificComponents = () => {
    switch (crole) {
      case 'CSuiteLeader':
        return <CSUIT />

      default:
        return <p>Invalid role</p>
    }
  }

  return <div>{renderRoleSpecificComponents()}</div>
}

export default RolePage
