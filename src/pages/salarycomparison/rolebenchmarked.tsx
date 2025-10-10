import React from 'react'
import MainHeader from '../../Salarycomparison/mainheader'
import RoleBenchmarked from '../../Salarycomparison/RoleBenchmarked'
import WhyjoinActualized from '../../Salarycomparison/RoleBenchmarked/whyjoinActualized'
import { CommonContext } from '../../Components/Common/GlobalContext'

const RoleBenchmark = () => {
  const { userLoggedIn } = React.useContext(CommonContext)
  
  return (
    <>
      <MainHeader />
      <RoleBenchmarked />
      {!userLoggedIn && <WhyjoinActualized />}
    </>
  )
}

export default RoleBenchmark
