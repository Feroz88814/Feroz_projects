// components/CustomCard.tsx
import React from 'react'
import styles from './Cards.module.scss'
import CompanyCard from '../../DashboardLayout/Jobs/jobCard'

interface CustomCardProps {
  title?: string
  description?: string
  number?: any
  cardType?: 'insights' | 'jobs' | 'dashboard'
  collapsible?: boolean
  isOpen?: boolean
  onClick?: () => void
  jobs?: any
  content?: any // Define content prop
  activeTab?: any
  setActiveTab?: any
  download?: any
}

const CustomCard: React.FC<CustomCardProps> = ({
  title,
  description,
  number,
  cardType,
  collapsible,
  isOpen,
  onClick,
  jobs,
  content, // Destructure content prop
  activeTab,
  setActiveTab,
  download,
}) => {
  const custStyle = download ? { display: 'none' } : {}
  return (
    <div className="h-mob-100">
      {cardType && (
        <>
          {cardType === 'dashboard' && (
            <>
              {collapsible ? (
                <div className="act-card-gradient h-100">
                  <div
                    className={`${styles.act_recCard} ${styles.act_recCard_inline} act-cardrec position-relative`}
                    onClick={onClick}
                  >
                    <div className={`${styles.act_recCard__left}`}>
                      <h4 className="fs-18 fw-semibold">{title}</h4>
                      <p className={`${styles.act_recCard_des}`}>
                        {description}
                      </p>
                    </div>
                    <span className={`${styles.act_recCard__number} fw-medium`}>
                      {number}
                    </span>
                    <div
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
                    </div>
                  </div>
                </div>
              ) : (
                <div className="act-card-gradient h-100">
                  <div
                    className={`${styles.act_recCard} ${styles.act_recCard_inline} act-cardrec`}
                    onClick={onClick}
                  >
                    <div className={`${styles.act_recCard__left}`}>
                      <h4 className="fs-18 fw-semibold">{title}</h4>
                      <p className={`${styles.act_recCard_des}`}>
                        {description}
                      </p>
                    </div>
                    <span className={`${styles.act_recCard__number} fw-medium`}>
                      {number}
                    </span>
                  </div>
                </div>
              )}
              {isOpen && (
                <div
                  className={`${styles.act_recCard__content} act-border-rec mt-2 mt-md-0`}
                >
                  {content}
                </div>
              )}
            </>
          )}
          {cardType === 'insights' && (
            <>
              {collapsible ? (
                <div className="act-card-gradient h-100">
                  <div
                    className={`${styles.act_recCard} act-cardrec position-relative`}
                  >
                    <h3
                      className={`fw-semibold ${styles['act_recCard-title']}`}
                    >
                      {title}
                    </h3>
                    <p
                      className={`${styles.act_recCard_des} txt-blue-70 fw-reg`}
                    >
                      {description}
                    </p>
                    <div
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
                    </div>
                  </div>
                </div>
              ) : (
                <div className="act-card-gradient h-100" style={custStyle}>
                  <div className={`${styles.act_recCard} act-cardrec`}>
                    <h3
                      className={`fw-semibold ${styles['act_recCard-title']}`}
                    >
                      {title}
                    </h3>
                    <p
                      className={`${styles.act_recCard_des} txt-blue-70 fw-reg`}
                    >
                      {description}
                    </p>
                  </div>
                </div>
              )}
              {isOpen && (
                <div className={`${styles.act_recCard__content} mt-2 mt-md-0`}>
                  {content}
                </div>
              )}
            </>
          )}
          {cardType === 'jobs' && (
            <>
              {collapsible ? (
                <div className="act-card-gradient1 h-100">
                  <CompanyCard
                    key={jobs.shortlisted_id}
                    id={jobs.shortlisted_id}
                    companycard="vertical"
                    status={
                      jobs.offer_status === 'Offer Accepted' ||
                      jobs.shortlisted_status === 'Withdrawn'
                        ? jobs.offer_status
                        : jobs.offer_status === 'Offer Sent'
                          ? 'Offer Made'
                          : jobs.shortlisted_status
                    }
                    companyname={jobs.company_name}
                    location={jobs.location}
                    jobposition={jobs.candidate_role}
                    ceo={jobs.ceo_name}
                    headquarters={jobs.company_headquaters}
                    logoUrl={jobs.company_logo}
                    activeTab={activeTab}
                    fetchActiveTab={setActiveTab}
                  />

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
                </div>
              ) : (
                <div className="act-card-gradient h-100"></div>
              )}
              {isOpen && (
                <div className={`${styles.act_recCard__content} mt-2 mt-md-0`}>
                  {content}
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  )
}

export default CustomCard
