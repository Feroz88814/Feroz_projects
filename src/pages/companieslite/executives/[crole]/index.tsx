// pages/onboarding/role/[role].tsx
import React from 'react'
import { useRouter } from 'next/router'
// import styles from '../../../../Onboarding/Common/Onboarding.module.scss'
import CSUIT from '../../../../Companydashboard/dashboard/Csuit'
import CLEVEL from '../../../../Companydashboard/dashboard/CLEVEL'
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
      case 'CLevelSuccessor':
        return <CLEVEL />
      default:
        return <p>Invalid role</p>
    }
  }

  return <div>{renderRoleSpecificComponents()}</div>
}

export default RolePage
