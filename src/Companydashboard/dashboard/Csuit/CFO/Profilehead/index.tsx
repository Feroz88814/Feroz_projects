import React from 'react'
import styles from '../../../../../Companydashboard/Common/Cards/Cards.module.scss'
import Image from 'next/image'
import Link from 'next/link'
import StarIcon from '../../../../../../public/images/svg/dashboard/star.svg'
import Trash from '../../../../../../public/images/svg/dashboard/trash3.svg'
import Accepted from '../../../../../../public/images/svg/dashboard/Accepted.svg'
import James from '../../../../../../public/images/CFO/james.png'
import Ana from '../../../../../../public/images/CFO/ana.png'
import Noah from '../../../../../../public/images/CFO/noah.png'
// Import common icons
import Icon from '../../../../../../public/images/CFO/company.png'
import Icon2 from '../../../../../../public/images/CFO/brief_case.png'
import Icon3 from '../../../../../../public/images/CFO/map.png'
import emailIcon from '../../../../../../public/images/CFO/mail.png'
import { getTabkey } from '../../../../../Companydashboard/Common/navTabs'
const profileData = [
  {
    title: 'Medi Tech',
    imageUrl: Icon,
  },
  {
    title: 'Financial Services',
    imageUrl: Icon2,
  },
  {
    title: 'Buffalo, New York',
    imageUrl: Icon3,
  },
]

const ProfileDataItem = ({ imageUrl, title, isLast }: any) => (
  <div className={`act_profile_data mt-1 ${isLast ? '' : 'mb-1'}`}>
    <p>
      <Image
        src={imageUrl}
        alt="download icon"
        width={15}
        height={15}
        className="mb-1"
      />
      <span className="mx-1 text-body-secondary">{title}</span>
      {!isLast && <span className="separator m-2 text-body-secondary">|</span>}
    </p>
  </div>
)
const ProfileHead = ({ title, subTitle, email, showButtons = true }: any) => {
  const tabkey = getTabkey()
  let mainIcon
  switch (title) {
    case 'James Chapman':
      mainIcon = James
      break
    case 'Ana Alvarez':
      mainIcon = Ana
      break
    case 'Noah Williams':
      mainIcon = Noah
      break

    default:
      mainIcon = James // Default icon
      break
  }

  return (
    <div className={`${styles.act_profile_head} act-cardrec gap-4`}>
      <span className={`${styles.act_recCard__number} fw-medium`}>
        <Image src={mainIcon} alt="download icon" width={109} height={109} />
      </span>
      <div className={`${styles.act_recCard__left} `}>
        <div className="d-flex align-items-center justify-content-between">
          <div>
            <h1 className={`${styles.act_recCard__head} fw-semibold mb-1`}>
              {title}
              <div className="float-end mx-3 bg-body-secondary px-3">
                {tabkey === 'Selected' && (
                  <>
                    <Image
                      src={Accepted}
                      alt="download icon"
                      className="mt-1"
                    />
                    <span className="fs-12 mx-1 text-success">
                      {showButtons ? 'Offer Accepted' : 'Selected'}
                    </span>
                  </>
                )}
              </div>
            </h1>
            <p className={`${styles.act_recCard_des}`}>{subTitle}</p>
          </div>
          <div
            className={
              tabkey !== 'Selected'
                ? `${styles.act_heading_btns} d-flex gap-3 position-absolute mb-3`
                : tabkey === 'Selected'
                  ? styles.act_heading_position
                  : ''
            }
          >
            {showButtons &&
              tabkey !== 'Selected' &&
              tabkey !== 'Offer Declined' && (
                <button
                  className={`act-btn act-border-pri-info py-2 d-flex gap-2  ${styles['act-btntab-item']}`}
                >
                  <Image src={Trash} alt="download icon" className="mt-1" />
                  Drop
                </button>
              )}
            {showButtons && tabkey === 'Shortlisted' && (
              <button
                type="submit"
                className="act-btn act-btn-primary py-2 d-flex gap-2 align-items-center"
              >
                Move to Interview
              </button>
            )}
            {tabkey === 'Interview' && (
              <button
                type="submit"
                className="act-btn act-btn-primary py-2 d-flex gap-2 align-items-center"
              >
                Offer Job
              </button>
            )}
            {showButtons && tabkey === 'Selected' && (
              <Link href="/companieslite/completesearch">
                <button type="submit" className="act-btn act-btn-primary py-2">
                  Complete Search
                </button>
              </Link>
            )}
            {tabkey !== 'Shortlisted' &&
              tabkey !== 'Offer Declined' &&
              tabkey !== 'Interview' &&
              tabkey !== 'Selected' && (
                <button
                  className={`act-btn act-border-pri-info py-2 d-flex gap-2 ${styles['act-btntab-item']}`}
                >
                  <Image src={StarIcon} alt="download icon" />
                  Keep
                </button>
              )}
          </div>
        </div>
        <div className="act_profile_row d-flex">
          {profileData.map((tab: any, index: number) => (
            <ProfileDataItem
              key={index}
              imageUrl={tab.imageUrl}
              title={tab.title}
              isLast={index === profileData.length - 1}
            />
          ))}
        </div>
        <div className="mt-1">
          <Image
            src={emailIcon}
            alt="emailIcon"
            width={15}
            height={15}
            className="mb-1"
          />
          <span className="mx-1 text-body-secondary">{email}</span>
        </div>
      </div>
    </div>
  )
}

export default ProfileHead
