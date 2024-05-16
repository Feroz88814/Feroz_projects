// pages/dashboard/index.js
import React from 'react'
import DashboardLayout from '../../Companydashboard'
import { Gatekeeper } from '../../Components/Common/GateKeeper'

const DashboardIndex = () => {
  return (
    <Gatekeeper>
      <DashboardLayout />
    </Gatekeeper>
  )
}

export default DashboardIndex
