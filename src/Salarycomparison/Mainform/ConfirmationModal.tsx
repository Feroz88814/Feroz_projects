import React, { ReactNode } from 'react'
import Image from 'next/image'
import Notification from '../../../public/images/SalaryComparison/Group.svg'
import CustomModal from '../../Components/Common/modal'
import { useWindowSize } from '../../Components/Common/Methods'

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
  const { width } = useWindowSize()
  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold

  return (
    <CustomModal
      isOpen={isOpen}
      closeModal={onClose}
      dynamicClass={`act-modal-sm ${!isDesktop ? 'mobile-modal' : ''}`}
      backdrop="static"
      keyboard={false}
      content={
        <div className={`p-2 ${!isDesktop ? 'mobile-content' : ''}`}>
          <div className="text-center">
            <span role="img" aria-label="alert">
              <Image 
                height={isDesktop ? 80 : 60} 
                width={isDesktop ? 70 : 50} 
                src={Notification} 
                alt="check" 
              />
            </span>

            <h5 className={`fw-bold ${!isDesktop ? 'fs-18' : ''}`}>
              Details pending!
            </h5>
            <p className={`text-muted mt-2 ${!isDesktop ? 'fs-14' : ''}`}>
              {message}
            </p>
          </div>

          {/* Button Layout - Horizontal on desktop, vertical on mobile */}
          <div className={`${isDesktop ? 'd-flex justify-content-center gap-3' : 'd-flex flex-column gap-2'} mt-4`}>
            <button 
              className={`act-btn act-border-pri-info ${!isDesktop ? 'w-100' : ''}`} 
              onClick={onContinue}
            >
              Continue To Payment Anyway
            </button>
            <button 
              className={`act-btn act-btn-primary ${!isDesktop ? 'w-100' : ''}`} 
              onClick={onRedirect}
            >
              Ok, Got It
            </button>
          </div>

          {/* Cancel Button */}
          <div className="text-center mt-3">
            <button 
              className={`act-btn text-primary-emphasis ${!isDesktop ? 'fs-20' : ''}`} 
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </div>
      }
    />
  )
}

export default ConfirmationModal