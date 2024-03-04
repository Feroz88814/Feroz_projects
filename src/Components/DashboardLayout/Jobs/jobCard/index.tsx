import React from 'react'
import Image from 'next/image'
import styles from './jobsCard.module.scss'
import markerIcon from "../../../../../public/images/svg/dashboard/jobs/marker.svg"

interface CompanyCardProps {
  jobposition: string
  companyname: string,
  location: string,
  status: string,
  ceo: string
  headquarters: string
  logoUrl: any
}

const CompanyCard: React.FC<CompanyCardProps> = ({
  jobposition,
  companyname,
  location,
  status,
  ceo,
  headquarters,
  logoUrl,
}) => {

  const getStatusColorClass = () => {
    // Customize this logic based on your specific statuses
    if (status === 'Declined') {
      return styles.declinedStatus; // Add a CSS class for declined status
    } else if (status === 'Approved') {
      return styles.approvedStatus; // Add a CSS class for approved status
    }
    return styles.normalStatus;
  };


  return (
    <div className="act-card-gradient h-100">
      <div className={styles['act-card-info']}>
        <div className={styles['act-card-gradient__head']}>
          <div className={styles['act-cardmedia']}>
            <div className={`${styles['act-cardmedia__left']} act-flexVr justify-content-center`}>
              <Image
                src={logoUrl}
                alt={`${jobposition} Logo`}
              />
            </div>
            <div className={styles['act-cardmedia__body']}>
              <div className={styles['act-inline-list']}>
                  <span>{companyname}</span>
                  <span><Image className='me-1' height={14} width={14} src={markerIcon} alt="Location icon" />{location}</span>
                  <span className={`${styles['act-status']} ${getStatusColorClass()} fw-semibold`}>{status}</span>
              </div>
              <h4 className={`${styles['act-cardmedia-title']} mb-0 fw-semibold mt-1`}>{jobposition}</h4>
            </div>
          </div>
        </div>
        <div className={styles['act-card-gradient__body']}>
          <p className={styles['act-rowgrid']}>CEO: <span>{ceo}</span></p>
          <p className={styles['act-rowgrid']}>Headquarters: <span>{headquarters}</span></p>
        </div>
      </div>
    </div>
  )
}

export default CompanyCard
