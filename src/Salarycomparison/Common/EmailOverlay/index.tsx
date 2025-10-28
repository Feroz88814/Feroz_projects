import { Modal, Spinner } from 'react-bootstrap'
import { useState, useEffect } from 'react'
import styles from '../EmailOverlay/EmailOverlay.module.scss' // Create this SCSS file

// Enhanced SendingReportModal component
interface SendingReportModalProps {
  isOpen: boolean
  status: 'idle' | 'sending' | 'success' | 'error'
  userEmail?: string | null
  currentStep?: number
  totalSteps?: number
}

const EmailOverlay: React.FC<SendingReportModalProps> = ({
  isOpen,
  status,
  userEmail,
  currentStep = 1,
  totalSteps = 3,
}) => {
  const [progressStep, setProgressStep] = useState(1)

  // Reset progress when modal opens
  useEffect(() => {
    if (isOpen && status === 'sending') {
      setProgressStep(1)
    }
  }, [isOpen, status])

  // Simulate progress steps when in sending state
  useEffect(() => {
    let interval: NodeJS.Timeout

    if (isOpen && status === 'sending') {
      interval = setInterval(() => {
        setProgressStep((prev) => {
          if (prev < totalSteps) {
            return prev + 1
          }
          return prev
        })
      }, 1500) 
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isOpen, status, totalSteps])

  const getModalContent = () => {
    const currentProgressStep =
      status === 'sending' ? progressStep : currentStep

    switch (status) {
      case 'sending':
        const stepMessages = [
          'Creating your personalized salary analysis...',
          'Preparing comprehensive PDF report...',
          'Securely sending to your email...',
        ]

        const stepIcons = ['📊', '📄', '✉️']

        return {
          title: 'Generating Your Report',
          subtitle: 'Your salary insights are being prepared',
          message:
            stepMessages[currentProgressStep - 1] ||
            'Processing your report...',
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
          title: 'Almost There!',
          subtitle: 'Your results are ready to view',
          message:
            'We encountered an issue sending the email, but your salary analysis is complete. You can download the report directly from the results page.',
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

  return (
    <Modal
      show={isOpen}
      centered
      backdrop="static"
      keyboard={false}
      size="sm"
      className={styles.emailOverlayModal}
      dialogClassName={styles.modalDialog}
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

          {/* Success/Error specific elements */}
          {status === 'success' && (
            <div className={styles.successAnimation}>
              <div className={styles.pulseDot}></div>
            </div>
          )}
        </div>
      </Modal.Body>
    </Modal>
  )
}

export default EmailOverlay
