import React from 'react'
// import styles from '../../../../../Companydashboard/dashboard/dashboard.module.scss'
import Link from 'next/link'
const CloseSearch = ({ data }: any) => {
  console.log(data, 'daaaaaaaaaaaaaa')
  return (
    <div
      className="container d-flex justify-content-end flex-column"
      style={{ height: '50vh' }}
    >
      <div className={`text-center `}>
        <h4 className="fs-20 fw-semibold mt-5 text-body-secondary">
          CFO Search Complete
        </h4>
      </div>
      <div className="d-flex justify-content-center gap-4 m-4">
        <Link
          className="act-btn act-border-pri-info"
          href="/companieslite/executive"
        >
          <span>View Current Searches</span>
        </Link>
        <Link
          className="act-btn act-border-pri-info"
          href="/companieslite/currentsearch"
        >
          <span>Start New Search</span>
        </Link>
      </div>
    </div>
  )
}

export default CloseSearch
