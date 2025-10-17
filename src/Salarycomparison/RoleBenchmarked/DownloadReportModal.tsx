// components/DownloadReportCard.tsx
import React, { useState, useRef, useEffect } from 'react'
import styles from '../RoleBenchmarked/DownloadReportModal.module.scss'

interface DownloadReportCardProps {
  isOpen: boolean
  onClose: () => void
  // eslint-disable-next-line no-unused-vars
  onShare: (email: string) => void
  loading?: boolean
  triggerRef: React.RefObject<HTMLButtonElement>
}

const DownloadReportCard: React.FC<DownloadReportCardProps> = ({
  isOpen,
  onClose,
  onShare,
  loading = false,
  triggerRef,
}) => {
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState('')
  const cardRef = useRef<HTMLDivElement>(null)
  const [localLoading, setLocalLoading] = useState(false)
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        cardRef.current &&
        !cardRef.current.contains(event.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen, onClose, triggerRef])

  // Reset form when card opens/closes
  useEffect(() => {
    if (!isOpen) {
      setEmail('')
      setEmailError('')
    }
  }, [isOpen])

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const handleShare = async () => {
    if (!email.trim()) {
      setEmailError('Please enter your email address')
      return
    }

    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address')
      return
    }
    setEmailError('')
    setLocalLoading(true)
    try {
      await onShare(email)
    } finally {
      setLocalLoading(false)
    }
  }
 const isButtonLoading = loading || localLoading
  const handleClose = () => {
    setEmail('')
    setEmailError('')
    onClose()
  }

  if (!isOpen) return null

  return (
    <div ref={cardRef} className={styles.downloadCard}>
      <div className={styles.cardContent}>
        <div className={styles.inputSection}>
          <p className={`fw-semibold fw-600`}>
            Enter your email ID to download report
          </p>
          <input
            type="email"
            placeholder="example@email.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              if (emailError) setEmailError('')
            }}
            className={`${styles.emailInput} ${
              emailError ? styles.inputError : ''
            } `}
            disabled={loading}
          />
          {emailError && (
            <div className={styles.errorMessage}>{emailError}</div>
          )}
        </div>

        <div className={styles.note}>
          <strong>Note:</strong> The report will be shared to the mail ID
          shared.
        </div>

        <div className="d-flex justify-content-around">
          <button
            className="act-btn act-border-pri-info"
            onClick={handleClose}
            disabled={loading}
            type="button"
          >
            Cancel
          </button>
          <button
            className="act-btn act-btn-primary"
            onClick={handleShare}
            disabled={loading}
            type="button"
          >
            {isButtonLoading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" />
                Sharing...
              </>
            ) : (
              'Share Report'
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default DownloadReportCard
