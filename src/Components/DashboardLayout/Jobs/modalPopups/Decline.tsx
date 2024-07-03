import React from 'react'
import styles from './modalpops.module.scss'
//import Image from 'next/image'
//import bellIcon from '../../../../../public/images/svg/dashboard/jobs/bell.svg'

interface DeclineProps {
  onCloseModal: () => void
  onSureClick: () => void
  type: 'Accept' | 'Decline' | 'Withdrawn' | 'Delete'
  data: any
}

const Decline: React.FC<DeclineProps> = ({
  onCloseModal,
  onSureClick,
  type,
  data,
}) => {
  const handleLaterClick = () => {
    onCloseModal()
  }
  console.log(data)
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
    console.log(data)
    if (type === 'Accept') {
      return (
        <>
          <h4 className="fs-18 fw-semibold mt-4 pt-2">
            Are you sure you want accept the connection!
          </h4>
        </>
      )
    } else if (type === 'Withdrawn') {
      return (
        <>
          <h4 className="fs-18 fw-semibold mt-4 pt-2">
            Are you sure you want to withdraw the connection?
          </h4>
        </>
      )
    } else if (type === 'Decline') {
      return (
        <>
          <h4 className="fs-18 fw-semibold mt-4 pt-2">
            Are you sure you want to decline the connection!
          </h4>
        </>
      )
    } else if (type === 'Delete') {
      return (
        <>
          <h4 className="fs-18 fw-semibold mt-4 pt-2">
            Are you sure you want to delete team member!
          </h4>
        </>
      )
    }
    return null
  }

  return (
    <div className={`${styles['act-modal-bodycnt']} text-center`}>
      {getContent()}
      <div className={`${styles['act-modal-btncontainer']} mt-4 mb-2`}>
        <button
          className={`act-btn act-border-pri-info ${styles['act-modal-btn']}`}
          onClick={handleLaterClick}
        >
          No
        </button>
        <button
          className={`act-btn act-btn-primary ${styles['act-modal-btn']}`}
          onClick={onSureClick}
        >
          Yes
        </button>
      </div>
    </div>
  )
}

export default Decline
