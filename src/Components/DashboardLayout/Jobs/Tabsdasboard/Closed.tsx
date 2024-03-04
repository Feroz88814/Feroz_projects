import React from 'react'
import CompanyCard from '../jobCard';
import teslaIcon from "../../../../../public/images/dashboard/Jobs/tesla.png"
import styles from "../jobs.module.scss"

const Closed = () => {
  return (
    <div className={styles['act-card-group']}>
      <CompanyCard status="hello" companyname="Tesla" location="Texas" jobposition="Chief Financial Officer" ceo="Elon Musk" headquarters="Austin, Texas, USA" logoUrl={teslaIcon} />
    </div>
  )
}
export default Closed;
