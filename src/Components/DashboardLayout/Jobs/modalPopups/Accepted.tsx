import React from 'react'
import styles from './modalpops.module.scss'
import Image from 'next/image'
import bellIcon from '../../../../../public/images/svg/dashboard/jobs/bell.svg'


interface AcceptedProps {
    onCloseModal: () => void;
  }
  

  const Accepted: React.FC<AcceptedProps> = ({ onCloseModal }) => {
    const handleLaterClick = () => {
        onCloseModal();
      };
    
  return (
    <div className={`${styles['act-modal-bodycnt']} text-center`}>
      <Image src={bellIcon} alt="bell icon" />
      <h4 className="fs-18 fw-semibold mt-4 pt-2">
        We’ll notify Tesla that you’ve accepted the offer!
      </h4>
      <p className={`${styles['act-modal-bodycnt__des']} fs-12 mx-auto`}>
        Kindly complete the feedback form to aid our continuous improvement
        efforts.
      </p>
      <div className={`${styles['act-modal-btncontainer']} mt-4`}>
        <button className={`act-btn act-border-pri-info ${styles['']}`} onClick={handleLaterClick}>Later</button>
        <button className='act-btn act-btn-primary'>Sure</button>
      </div>
    </div>
  )
}

export default Accepted
