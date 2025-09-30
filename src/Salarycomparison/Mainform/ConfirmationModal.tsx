import React from 'react'

import styles from '../Common/Comparison.module.scss'
import CustomModal from '../../Components/Common/modal'
interface ConfirmationModalProps {
  isOpen: boolean
  onClose: () => void
  onContinue: () => void
  onRedirect?: () => void
  message: string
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
        <div className={styles.confirmModal}>
          <div className="text-center">
            <div className="mb-3">
              <span role="img" aria-label="alert" style={{ fontSize: 40 }}>
                🔔
              </span>
            </div>
            <h5 className="fw-bold">Details pending!</h5>
            <p className="text-muted mt-2">{message}</p>
          </div>

          <div className="d-flex justify-content-center gap-3 mt-4">
            <button className="btn btn-outline-primary" onClick={onContinue}>
              Continue To Payment Anyway
            </button>
            <button className="btn btn-primary" onClick={onRedirect}>
              Ok, Got It
            </button>
          </div>

          <div className="text-center mt-3">
            <button className="btn btn-link text-danger" onClick={onClose}>
              Cancel
            </button>
          </div>
        </div>
      }
    />
  )
}

export default ConfirmationModal
