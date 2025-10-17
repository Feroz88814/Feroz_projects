import React, { useState, useEffect } from 'react'
import MainHeader from '../../Salarycomparison/mainheader'
import MainForm from '../../Salarycomparison/Mainform'
import ModalOverlay from '../../Onboarding/Common/screenOverlay'
import Datafetch from '../../Onboarding/DataFetching'

const SalaryComparison = () => {
  const [showOverlay, setShowOverlay] = useState(true)
  const [jobrole, setJobrole] = useState<any>(null)
  const [dataLoading, setDataLoading] = useState(true)

  const { data } = Datafetch('c-level-leader')

  useEffect(() => {
    if (data && data.length > 0) {
      const roles = data[0]?.onboardingOption[0]?.onboading_dropdown?.map(
        (el: any) => ({ value: el.items, label: el.items }),
      )
      setJobrole({ options: { roles } })
      setDataLoading(false)
      setTimeout(() => {
        setShowOverlay(false)
      }, 800)
    }
  }, [data])

  // Show overlay while data is loading
  useEffect(() => {
    if (dataLoading) {
      setShowOverlay(true)
    }
  }, [dataLoading])

  return (
    <>
      {dataLoading && <ModalOverlay /> }

      <div>
        <MainHeader />
        <MainForm data={jobrole} dataLoading={showOverlay} />
      </div>
    </>
  )
}

export default SalaryComparison
