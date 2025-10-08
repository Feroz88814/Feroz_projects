import React from 'react'
import MainHeader from '../../Salarycomparison/mainheader'
import RoleBenchmarked from '../../Salarycomparison/RoleBenchmarked'
import BenchmarkHeader from '../../Salarycomparison/RoleBenchmarked/benchmarkHeader'
import WhyjoinActualized from '../../Salarycomparison/RoleBenchmarked/whyjoinActualized'

const RoleBenchmark = () => {
  return (
    <>
      <MainHeader />
      <div className='border-bottom pb-3'>
        <BenchmarkHeader/>
      </div>
      <RoleBenchmarked />
      <WhyjoinActualized/>
    </>
  )
}

export default RoleBenchmark
