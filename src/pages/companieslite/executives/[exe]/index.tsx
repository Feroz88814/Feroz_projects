// pages/onboarding/role/[role].tsx
import React from 'react'
import { useRouter } from 'next/router'
import CSUIT from '../../../../Companydashboard/dashboard/Csuit'
import { useRemoveBodyBorder } from '../../../../Components/Common/Methods'

const ExecutivePage = () => {
  const router = useRouter()
  const { exe } = router.query

  //removing border
  useRemoveBodyBorder()

  const renderExeSpecificComponents = () => {
    switch (exe) {
      case 'CSuiteLeader':
        return <CSUIT />

      default:
        return <p>Invalid role</p>
    }
  }

  return <div>{renderExeSpecificComponents()}</div>
}

export default ExecutivePage
