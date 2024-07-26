import React from 'react'
import styles from '../../../../../Companydashboard/Common/Cards/Cards.module.scss'
import Image from 'next/image'
import StarIcon from '../../../../../../public/images/svg/dashboard/star.svg'
import Trash from '../../../../../../public/images/svg/dashboard/trash3.svg'
import Accepted from '../../../../../../public/images/svg/dashboard/Accepted.svg'
// Import common icons
import Icon from '../../../../../../public/images/CFO/company.png'
import Icon2 from '../../../../../../public/images/CFO/brief_case.png'
import Icon3 from '../../../../../../public/images/CFO/map.png'
import emailIcon from '../../../../../../public/images/CFO/mail.png'
import { getTabkey } from '../../../../../Companydashboard/Common/navTabs'
import { interviewCompany } from '../../../../../pages/api/companiesOnboarding'
import { useRouter } from 'next/router'
import { showToast } from '../../../../../Components/Common/Methods'
import Avatar from '../../../../../../public/images/avatar.png'

const ProfileDataItem = ({ imageUrl, title, isLast }: any) => (
  <div className={`act_profile_data mt-1 ${isLast ? '' : 'mb-1'}`}>
    <p>
      <Image
        src={imageUrl ? imageUrl : Avatar}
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
const ProfileHead = ({
  title,
  subTitle,
  email,
  imageMain,
  showButtons = true,
  profileData1,
  setLoading,
  onTabChange,
  searchParams,
}: any) => {
  const router = useRouter()

  const handleMoveToInterview = async () => {
    const data = {
      shortlisted_id: profileData1?.[0].shortlisted_id,
      key: 'interview_status',
      value: true,
    }
    interviewCompany(data)
      .then((res: any) => {
        if (res?.data?.status) {
          setLoading(true)
          onTabChange('Interview')
        } else {
          setLoading(true)
          showToast(res?.data?.message)
        }
      })
      .catch((err) => showToast(err.message))
  }

  const handleDropToInterview = async () => {
    const data = {
      shortlisted_id: profileData1?.[0].shortlisted_id,
      key: null,
      value: 'drop',
    }
    try {
      await interviewCompany(data)
      //onTabChange('Interview')
      setLoading(true)
    } catch (error) {
      console.error(error)
    }
  }

  const handleKeepToShortlist = async () => {
    const data = {
      shortlisted_id: profileData1?.[0].shortlisted_id,
      key: 'move_to_shortlist',
      value: 'shortlisted',
    }
    interviewCompany(data)
      .then((res: any) => {
        if (res?.data?.status) {
          setLoading(true)
          onTabChange('Shortlisted')
        } else {
          setLoading(true)
          showToast(res?.data?.message)
        }
      })
      .catch((err) => showToast(err.message))
  }

  const handleOffer = async () => {
    const data = {
      shortlisted_id: profileData1?.[0].shortlisted_id,
      key: 'offer_status',
      value: 'Offer Sent',
    }
    interviewCompany(data)
      .then((res: any) => {
        if (res?.data?.status) {
          setLoading(true)
          onTabChange('Selected')
        } else {
          setLoading(true)
          showToast(res?.data?.message)
        }
      })
      .catch((err) => showToast(err.message))
  }

  const profileData = [
    {
      title: `${profileData1 && profileData1?.[0]?.name_of_the_company}`,
      imageUrl: Icon,
    },
    {
      title: `${
        profileData1 &&
        profileData1?.[0]?.target_industry[0]?.replaceAll('_', ' ')
      }`,
      imageUrl: Icon2,
    },
    {
      title: `${(profileData1 && profileData1?.[0]?.location) || '--'}`,
      imageUrl: Icon3,
    },
  ]
  const tabkey = getTabkey()
  const handleCompleteSearch = async () => {
    router.push(
      {
        pathname: `/companieslite/completesearch`,
        query: {
          profileData: JSON.stringify(profileData1),
          subTitle: subTitle,
          searchParams: searchParams?.candidate_type,
          searchvalues: JSON.stringify(searchParams),
        },
      },
      `/companieslite/completesearch`,
    )
  }
  const isWidthdrwan =
    profileData1 && profileData1?.[0]?.shortlisted_status === 'Withdrawn'
  const isDeclined =
    profileData1 && profileData1?.[0]?.offer_status === 'Declined'
  const dropStatus =
    (profileData1 && profileData1?.[0]?.offer_status === 'drop') ||
    profileData1?.[0]?.record_status === 'inactive'

  return (
    <div className={`${styles.act_profile_head} act-cardrec gap-md-4 `}>
      <span className={`${styles.act_recCard__number} fw-medium`}>
        <Image
          src={imageMain ? imageMain : Avatar}
          alt={title}
          width={109}
          height={109}
        />
      </span>
      <div className={`${styles.act_recCard__left} w-100`}>
        <div className="d-flex flex-wrap align-items-center justify-content-between">
          <div>
            <h1 className={`${styles.act_recCard__head} fw-semibold mb-1`}>
              {title}

              <div className={`${styles.offer_heading} float-end mx-3 px-3`}>
                {tabkey === 'Selected' && (
                  <>
                    <Image
                      src={Accepted}
                      alt="Offer Accepted"
                      className="mt-1"
                    />

                    <span className={`${styles.__offer_text} fs-12 mx-1`}>
                      {profileData1 &&
                      profileData1?.[0].offer_status === 'Offer Sent'
                        ? 'Offer Sent'
                        : 'Offer Accepted'}
                    </span>
                  </>
                )}
              </div>
            </h1>
            <p className={`${styles.act_recCard_des}`}>{subTitle}</p>
          </div>
          <div
            className={`${styles.act_heading_btns} d-flex align-items-center gap-3 mb-3`}
          >
            {showButtons &&
              tabkey !== 'Selected' &&
              tabkey !== 'Offer Declined' &&
              !isWidthdrwan &&
              !dropStatus && (
                <button
                  type="submit"
                  onClick={handleDropToInterview}
                  className={`act-btn act-border-pri-info py-2 my-2 d-flex gap-3 ${styles['act-btntab-item']}`}
                >
                  <Image src={Trash} alt="download icon" className="mt-1" />
                  Drop
                </button>
              )}
            {profileData1 &&
              tabkey === 'Shortlisted' &&
              !dropStatus &&
              !isWidthdrwan &&
              !isDeclined && (
                <button
                  type="submit"
                  className="act-btn act-btn-primary py-2 my-2 fs-16 d-flex gap-2 align-items-center"
                  onClick={handleMoveToInterview}
                  disabled={
                    profileData1?.[0].interview_status === true ? true : false
                  }
                >
                  Move to Interview
                </button>
              )}
            {tabkey === 'Interview' &&
              !isWidthdrwan &&
              !dropStatus &&
              !isDeclined && (
                <button
                  type="submit"
                  className="act-btn act-btn-primary py-2 my-2 d-flex gap-2 align-items-center"
                  onClick={handleOffer}
                  disabled={
                    profileData1?.[0].offer_status === 'Offer Sent' ||
                    profileData1?.[0].offer_status === 'Offer Accepted'
                      ? true
                      : false
                  }
                >
                  Offer Job
                </button>
              )}
            {showButtons &&
              tabkey === 'Selected' &&
              !isWidthdrwan &&
              !dropStatus && (
                // <Link
                //   href={{
                //     pathname: '/companieslite/completesearch',
                //     query: { profileData: JSON.stringify(profileData1) },
                //   }}
                // >
                <button
                  type="submit"
                  className="act-btn act-btn-primary py-2 my-2"
                  onClick={handleCompleteSearch}
                  disabled={
                    profileData1?.[0].offer_status === 'Offer Sent'
                      ? true
                      : false
                  }
                >
                  Complete Search
                </button>
                // </Link>
              )}
            {tabkey !== 'Shortlisted' &&
              tabkey !== 'Offer Declined' &&
              tabkey !== 'Interview' &&
              tabkey !== 'Selected' &&
              !isWidthdrwan &&
              !dropStatus &&
              !isDeclined && (
                <button
                  onClick={handleKeepToShortlist}
                  className={`act-btn act-border-pri-info py-2 d-flex gap-2 ${styles['act-btntab-item']}`}
                  disabled={
                    profileData1?.[0].move_to_shortlist === 'shortlisted'
                      ? true
                      : false
                  }
                >
                  <Image src={StarIcon} alt="download icon" />
                  Keep
                </button>
              )}
            {isWidthdrwan && (
              <span className={`${styles['act-withdrawn']}`}>Withdrawn</span>
            )}
            {dropStatus && (
              <span className={`${styles['act-withdrawn']}`}>Dropped</span>
            )}
            {isDeclined && (
              <span className={`${styles['act-withdrawn']}`}>
                Offer Declined
              </span>
            )}
          </div>
        </div>
        <div className="d-flex flex-wrap">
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
