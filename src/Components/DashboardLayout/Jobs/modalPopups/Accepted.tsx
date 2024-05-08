import React from 'react'
import styles from './modalpops.module.scss'
import Image from 'next/image'
import bellIcon from '../../../../../public/images/svg/dashboard/jobs/bell.svg'

interface AcceptedProps {
  onCloseModal: () => void
  onSureClick: () => void
  type: 'Accept' | 'Decline'
  data: any
}

const Accepted: React.FC<AcceptedProps> = ({
  onCloseModal,
  onSureClick,
  type,
  data,
}) => {
  const handleLaterClick = () => {
    onCloseModal()
  }

  // const handleSureClick = () => {
  //   if (type === 'Accept') {
  //     onSureClick(); // Call the onSureClick prop
  //     router.push('/executive-dashboard/Feedback')
  //   } else if (type === 'Decline') {
  //     onSureClick();
  //   }

  //   onCloseModal();
  // };

  const getContent = () => {
    if (type === 'Accept') {
      return (
        <>
          <h4 className="fs-18 fw-semibold mt-4 pt-2">
            We’ll notify {data?.company_name} that you’ve accepted the offer!
          </h4>
        </>
      )
    } else if (type === 'Decline') {
      return (
        <>
          <h4 className="fs-18 fw-semibold mt-4 pt-2">
            We’ll notify {data?.company_name} that you’ve declined the offer!
          </h4>
        </>
      )
    }
    return null
  }

  return (
    <div className={`${styles['act-modal-bodycnt']} text-center`}>
      <Image src={bellIcon} alt="bell icon" />
      {getContent()}
      <p className={`${styles['act-modal-bodycnt__des']} fs-12 mx-auto`}>
        Kindly complete the feedback form to aid our continuous improvement
        efforts.
      </p>
      <div className={`${styles['act-modal-btncontainer']} mt-4 mb-2`}>
        <button
          className={`act-btn act-border-pri-info ${styles['act-modal-btn']}`}
          onClick={handleLaterClick}
        >
          Later
        </button>
        <button
          className={`act-btn act-btn-primary ${styles['act-modal-btn']}`}
          onClick={onSureClick}
        >
          Sure
        </button>
      </div>
    </div>
  )
}

export default Accepted
