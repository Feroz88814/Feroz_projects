import { Modal, Spinner } from "react-bootstrap"
import { useState, useEffect } from 'react'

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
  totalSteps = 3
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
        setProgressStep(prev => {
          if (prev < totalSteps) {
            return prev + 1
          }
          return prev
        })
      }, 2000) // Change step every 2 seconds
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
          'Step 1 of 3: Creating your salary analysis...',
          'Step 2 of 3: Preparing PDF report...',
          'Step 3 of 3: Sending to your email...'
        ]
        
        return {
          title: 'Generating Your Report',
          message: stepMessages[currentProgressStep - 1] || 'Processing your report...',
          icon: <Spinner animation="border" variant="primary" />,
          showProgress: true,
          progressPercentage: (currentProgressStep / totalSteps) * 100
        }
      case 'success':
        return {
          title: 'Report Sent Successfully!',
          message: `Your salary comparison report has been generated and sent to ${userEmail || 'your email'}. Redirecting to your results...`,
          icon: <div style={{color: '#28a745', fontSize: '2.5rem', fontWeight: 'bold'}}>✓</div>,
          showProgress: false,
          progressPercentage: 100
        }
      case 'error':
        return {
          title: 'Report Generation Failed',
          message: 'We encountered an issue generating your report, but your results are ready. You can generate the report again from the results page.',
          icon: <div style={{color: '#dc3545', fontSize: '2.5rem'}}>⚠</div>,
          showProgress: false,
          progressPercentage: 0
        }
      default:
        return {
          title: 'Processing...',
          message: 'Please wait while we process your request.',
          icon: <Spinner animation="border" variant="primary" />,
          showProgress: false,
          progressPercentage: 0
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
    >
      <Modal.Body className="text-center p-4">
        <div style={{fontSize: '2rem', marginBottom: '1rem'}}>
          {content.icon}
        </div>
        <h5 className="mt-3 mb-2" style={{fontSize: '1.1rem'}}>{content.title}</h5>
        <p className="text-muted mb-3" style={{fontSize: '0.9rem', lineHeight: '1.4'}}>
          {content.message}
        </p>
        
        {content.showProgress && (
          <div>
            <div className="progress" style={{height: '8px', backgroundColor: '#f0f0f0'}}>
              <div 
                className="progress-bar" 
                style={{ 
                  width: `${content.progressPercentage}%`,
                  transition: 'width 0.5s ease-in-out',
                  backgroundColor: '#007bff'
                }} 
              />
            </div>
            <small className="text-muted mt-2 d-block">
              Step {progressStep} of {totalSteps}
            </small>
          </div>
        )}
      </Modal.Body>
    </Modal>
  )
}

export default EmailOverlay