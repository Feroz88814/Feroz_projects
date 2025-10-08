import React, { useEffect, useState } from 'react'
import styles from '../../Salarycomparison/RoleBenchmarked/benchmark.module.scss'
import { getDashboarddata, getLoggedInUser } from '../../pages/api/dashboard'
import {
  CapitalizeFirstLetter,
  showToast,
  useRemoveBodyBorder,
} from '../../Components/Common/Methods'
import ModalOverlay from '../../Onboarding/Common/screenOverlay'
import MarketContent from './marketContent'

const RoleBenchmarked = () => {
  useRemoveBodyBorder()
  const [dashData, setDashdata] = useState()

  const [name, setName] = useState<any>()
  const [initialLoading, setInitialLoading] = useState(false)
  useEffect(() => {
    setInitialLoading(true)
    getDashboarddata()
      .then((res: any) => setDashdata(res.data?.answersdata))
      .catch((err) => showToast(err.message))
      .finally(() => setInitialLoading(false))

    const loggedInuser: any = getLoggedInUser()
    if (loggedInuser) {
      const usera = loggedInuser && JSON.parse(loggedInuser)
      setName(
        CapitalizeFirstLetter(usera?.first_name) +
          ' ' +
          CapitalizeFirstLetter(usera?.last_name),
      )
    }
  }, [])

  return (
    <div className={`${styles['act-maincontent-wrap']} pt-md-3`}>
      <MarketContent />
      {initialLoading && <ModalOverlay />}
    </div>
  )
}

export default RoleBenchmarked
