import React from 'react'
import styles from '../../../../../Companydashboard/dashboard/dashboard.module.scss'
import Link from 'next/link'
import { currencyFormat } from '../../../../../Components/Common/Methods'
const CloseSearch = ({ title, resPayment, pricingAmt }: any) => {
  return (
    <div
      className="container d-flex justify-content-end flex-column"
      style={{ height: '55vh' }}
    >
      <div className={`text-center mt-5`}>
        <h2 className="fs-20 mt-2">Transactions ID</h2>
        <div className="fw-semibold">{resPayment?.[0]?.transactions_id}</div>
        <div className="p-2 fs-18">
          {pricingAmt && `Paid a fee of ${currencyFormat(pricingAmt)} `}
        </div>
      </div>
      <div className={`text-center `}>
        <h4 className="fs-20 fw-semibold mt-4 text-body-secondary">
          {title} Search Complete
        </h4>
      </div>
      <div className={`d-flex justify-content-center gap-4 m-4 ${styles.dashboard_mb_css}`}>
        <Link
          className="act-btn act-border-pri-info"
          href="/companieslite/currentsearch"
          style={{whiteSpace:"nowrap"}}
        >
          <span>View Current Searches</span>
        </Link>
        <Link
          className="act-btn act-border-pri-info"
          href="/companieslite/executive?modal=true"
        >
          <span>Start New Search</span>
        </Link>
      </div>
    </div>
  )
}

export default CloseSearch
