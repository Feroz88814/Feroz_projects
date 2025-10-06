import React, { ReactNode } from 'react'
import Image from 'next/image'
import Notification from '../../../public/images/SalaryComparison/Group.svg'
import styles from '../Common/Comparison.module.scss'
import CustomModal from '../../Components/Common/modal'
interface ConfirmationModalProps {
  isOpen: boolean
  onClose: () => void
  onContinue: () => void
  onRedirect?: () => void
  message: ReactNode
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  onClose,
  onContinue,
  onRedirect,
  message,
}) => {
  return (
    <CustomModal
      isOpen={isOpen}
      closeModal={onClose}
      dynamicClass="act-modal-sm"
      backdrop="static"
      keyboard={false}
      content={
        <div className='p-2'>
          <div className="text-center">
            <span role="img" aria-label="alert">
              <Image height={80} width={70} src={Notification} alt="check" />
            </span>

            <h5 className="fw-bold">Details pending!</h5>
            <p className="text-muted mt-2">{message}</p>
          </div>

          <div className="d-flex justify-content-center gap-3 mt-4">
            <button className="act-btn act-border-pri-info" onClick={onContinue}>
              Continue To Payment Anyway
            </button>
            <button className="act-btn act-btn-primary" onClick={onRedirect}>
              Ok, Got It
            </button>
          </div>

          <div className="text-center mt-3">
            <button className="act-btn" onClick={onClose}>
              Cancel
            </button>
          </div>
        </div>
      }
    />
  )
}

export default ConfirmationModal
