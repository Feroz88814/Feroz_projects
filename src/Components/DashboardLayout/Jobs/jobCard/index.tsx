import React from 'react'
import Image from 'next/image'
import styles from './jobsCard.module.scss'
import markerIcon from '../../../../../public/images/svg/dashboard/jobs/marker.svg'
import defaultCompanyLogo from '../../../../../public/images/company_logo.jpg'

interface CompanyCardProps {
  companycard?: 'vertical' | 'horizontal'
  jobposition: string
  companyname?: string
  location: string
  status?: string
  ceo?: string
  headquarters?: string
  logoUrl: any
  id?: any
  activeTab?: any
  fetchActiveTab?: any
}

const CompanyCard: React.FC<CompanyCardProps> = ({
  companycard,
  jobposition,
  companyname,
  location,
  status,
  ceo,
  headquarters,
  logoUrl,
  activeTab,
  id,
  fetchActiveTab,
}) => {
  const getStatusColorClass = () => {
    if (
      status === 'Request Declined' ||
      status === 'Offer Declined' ||
      status === 'Decline' ||
      status === 'Withdrawn' ||
      status === 'Declined' ||
      status === 'Connection Declined'
    ) {
      return styles.declinedStatus
    } else if (status === 'Approved') {
      return styles.approvedStatus
    }
    return styles.normalStatus
  }

  return (
    <>
      {companycard && (
        <>
          {companycard === 'vertical' && (
            <div
              className={`${styles['act-bgtransparent']} act-card-gradient h-auto bg-none mb-2`}
              onClick={() => fetchActiveTab(id)}
            >
              <div
                className={`${
                  status === 'Request Declined' ||
                  status === 'Declined' ||
                  status === 'Decline' ||
                  status === 'Withdrawn' ||
                  status === 'Declined Offer'
                    ? styles['act-card-info-blank']
                    : activeTab === id
                      ? styles['act-card-info-active']
                      : styles['act-card-info-blank']
                } ${activeTab === id ? 'active' : ''}`}
              >
                {/* <div
                  className={`${styles['act-mob-arrow']} act-mobile-accordian`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="8"
                    viewBox="0 0 14 8"
                    fill="none"
                  >
                    <path
                      d="M1 7L7 1L13 7"
                      stroke="black"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div> */}
                <div className={styles['act-card-gradient__head']}>
                  <div className={styles['act-cardmedia']}>
                    <div
                      className={`${styles['act-cardmedia__left']} act-flexVr justify-content-center`}
                    >
                      {/* {logoUrl && ( */}
                      <Image
                        src={logoUrl || defaultCompanyLogo}
                        alt={`Logo`}
                        width={100}
                        height={100}
                      />
                      {/* )} */}
                    </div>

                    <div className={styles['act-cardmedia__body']}>
                      <div className={`${styles['act-inline-list']} fs-14`}>
                        <span>{companyname}</span>
                        {location && (
                          <span>
                            <Image
                              className="me-1"
                              height={14}
                              width={14}
                              src={markerIcon}
                              alt="Location icon"
                            />
                            {location}
                          </span>
                        )}
                        <span
                          className={`${
                            styles['act-status']
                          } ${getStatusColorClass()} fw-semibold`}
                        >
                          {status === 'Request Sent'
                            ? 'Request Pending'
                            : status === 'Accepted'
                              ? 'In Process'
                              : status === 'Withdraw Connection'
                                ? 'Withdrawn'
                                : status}
                        </span>
                      </div>
                      <h4
                        className={`${styles['act-cardmedia-title']} mb-0 fw-semibold mt-1`}
                      >
                        {jobposition}
                      </h4>
                    </div>
                  </div>
                </div>
                <div className={styles['act-card-gradient__body']}>
                  {ceo && (
                    <p className={styles['act-rowgrid']}>
                      CEO <span>{ceo}</span>
                    </p>
                  )}
                  {headquarters && (
                    <p className={styles['act-rowgrid']}>
                      Headquarters <span>{headquarters}</span>
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
          {companycard === 'horizontal' && (
            <div
              className={`${styles['act-cardmedia']} align-items-md-center gap-3 gap-md-4`}
            >
              <div
                className={`${styles['act-cardmedia__left']} ${styles['act-cardradius-lg']} act-flexVr justify-content-center`}
              >
                {/* {logoUrl && ( */}
                <Image
                  src={logoUrl || defaultCompanyLogo}
                  alt={`${jobposition} Logo`}
                  width={100}
                  height={100}
                />
                {/* )} */}
              </div>
              <div
                className={`${styles['act-cardmedia__body']} ${styles['act-mediabody-gap']}`}
              >
                <h4
                  className={`${styles['act-cardmedia-title']} mb-0 fw-semibold`}
                >
                  {jobposition}
                </h4>
                <div className={`${styles['act-inline-list']} fs-16`}>
                  <span className="fw-semibold txt-blue-40">About Company</span>
                  {location && (
                    <span>
                      <Image
                        className="me-1"
                        height={14}
                        width={14}
                        src={markerIcon}
                        alt="Location icon"
                      />
                      {location}
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </>
  )
}

export default CompanyCard
