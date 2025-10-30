import { Modal, Spinner } from 'react-bootstrap'
import { useState, useEffect } from 'react'
import styles from '../EmailOverlay/EmailOverlay.module.scss'

interface EmailOverlayProps {
  isOpen: boolean
  status: 'idle' | 'sending' | 'success' | 'error'
  userEmail?: string | null
  currentStep?: number
  totalSteps?: number
  onClose?: () => void // Add this for manual closing
}

const EmailOverlay: React.FC<EmailOverlayProps> = ({
  isOpen,
  status,
  userEmail,
  currentStep = 1,
  totalSteps = 3,
  onClose,
}) => {
  const [progressStep, setProgressStep] = useState(1)
  const [showSuccessAnimation, setShowSuccessAnimation] = useState(false)

  // Reset progress when modal opens or status changes
  useEffect(() => {
    if (isOpen && status === 'sending') {
      setProgressStep(1)
      setShowSuccessAnimation(false)
    } else if (status === 'success') {
      setShowSuccessAnimation(true)
      // Auto-close on success after delay
      const timer = setTimeout(() => {
        if (onClose) {
          onClose()
        }
      }, 3000) // Close after 3 seconds on success
      return () => clearTimeout(timer)
    }
  }, [isOpen, status, onClose])

  // Simulate progress steps when in sending state
  useEffect(() => {
    let interval: NodeJS.Timeout

    if (isOpen && status === 'sending') {
      interval = setInterval(() => {
        setProgressStep((prev) => {
          if (prev < totalSteps) {
            return prev + 1
          }
          clearInterval(interval)
          return prev
        })
      }, 2000) // Increased to 2 seconds per step for more realistic timing
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isOpen, status, totalSteps])

  const getModalContent = () => {
    const currentProgressStep = status === 'sending' ? progressStep : currentStep

    switch (status) {
      case 'sending':
        const stepMessages = [
          'Creating your personalized salary analysis...',
          'Generating comprehensive PDF report...',
          'Securely sending to your email...',
        ]

        const stepIcons = ['📊', '📄', '✉️']

        return {
          title: 'Generating Your Report',
          subtitle: 'Your salary insights are being prepared',
          message: stepMessages[currentProgressStep - 1] || 'Finalizing your report...',
          additionalMessage: "Don't switch the window until report is generated", // Added message
          icon: stepIcons[currentProgressStep - 1] || '⏳',
          spinner: true,
          showProgress: true,
          progressPercentage: (currentProgressStep / totalSteps) * 100,
          stepNumber: currentProgressStep,
          totalSteps: totalSteps,
        }
      case 'success':
        return {
          title: 'Report Sent Successfully! 🎉',
          subtitle: 'Your comprehensive salary analysis is ready',
          message: `Your detailed salary comparison report has been generated and sent to ${
            userEmail || 'your email'
          }. You'll be redirected to your results shortly...`,
          icon: '✅',
          spinner: false,
          showProgress: false,
          progressPercentage: 100,
        }
      case 'error':
        return {
          title: 'Report Generation Complete',
          subtitle: 'Your results are ready to view',
          message: userEmail 
            ? `We've prepared your salary analysis! The report couldn't be sent to ${userEmail}, but you can download it directly below.`
            : 'Your salary analysis is complete! You can download the report directly from the results page.',
          icon: '📋',
          spinner: false,
          showProgress: false,
          progressPercentage: 0,
        }
      default:
        return {
          title: 'Processing Your Request',
          subtitle: 'Please wait a moment',
          message: "We're getting everything ready for you...",
          icon: '⏳',
          spinner: true,
          showProgress: false,
          progressPercentage: 0,
        }
    }
  }

  const content = getModalContent()

  // Don't render if not open and not in sending/success state
  if (!isOpen && status === 'idle') return null

  return (
    <Modal
      show={isOpen}
      centered
      backdrop="static"
      keyboard={false}
      size="sm"
      className={styles.emailOverlayModal}
      dialogClassName={styles.modalDialog}
      onHide={onClose} // Allow closing via backdrop click if provided
    >
      <Modal.Body className={styles.modalBody}>
        <div className={styles.contentWrapper}>
          {/* Main Icon/Spinner */}
          <div className={styles.iconContainer}>
            {content.spinner ? (
              <div className={styles.spinnerWrapper}>
                <Spinner
                  animation="border"
                  variant="primary"
                  className={styles.customSpinner}
                />
                <div className={styles.stepIcon}>{content.icon}</div>
              </div>
            ) : (
              <div className={`${styles.statusIcon} ${styles[status]}`}>
                {content.icon}
              </div>
            )}
          </div>

          {/* Content */}
          <div className={styles.textContent}>
            <h4 className={styles.title}>{content.title}</h4>
            {content.subtitle && (
              <p className={styles.subtitle}>{content.subtitle}</p>
            )}
            <p className={styles.message}>{content.message}</p>
            {/* Display the additional message only in sending state */}
            {status === 'sending' && content.additionalMessage && (
              <p className={styles.additionalMessage}>{content.additionalMessage}</p>
            )}
          </div>

          {/* Progress Section */}
          {content.showProgress && (
            <div className={styles.progressSection}>
              <div className={styles.progressContainer}>
                <div className={styles.progressBar}>
                  <div
                    className={styles.progressFill}
                    style={{ width: `${content.progressPercentage}%` }}
                  />
                </div>
                <div className={styles.progressText}>
                  <span className={styles.stepInfo}>
                    Step {content.stepNumber} of {content.totalSteps}
                  </span>
                  <span className={styles.percentage}>
                    {Math.round(content.progressPercentage)}%
                  </span>
                </div>
              </div>

              {/* Step Indicators */}
              <div className={styles.stepIndicators}>
                {[...Array(totalSteps)].map((_, index) => (
                  <div
                    key={index}
                    className={`${styles.stepDot} ${
                      index + 1 <= progressStep ? styles.active : ''
                    }`}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Success Animation */}
          {showSuccessAnimation && status === 'success' && (
            <div className={styles.successAnimation}>
              <div className={styles.pulseDot}></div>
            </div>
          )}

          {/* Action buttons for error state */}
          {status === 'error' && onClose && (
            <div className={styles.actionButtons}>
              <button 
                className={styles.closeButton}
                onClick={onClose}
              >
                Continue to Results
              </button>
            </div>
          )}
        </div>
      </Modal.Body>
    </Modal>
  )
}

export default EmailOverlay