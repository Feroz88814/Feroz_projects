import React, { useState } from 'react'
import styles from './portfolio.module.scss'

const InvitePeersForm: React.FC<{
  onCancel: () => void
  onSend: () => void
}> = ({ onCancel, onSend }) => {
  const [emails, setEmails] = useState<string[]>([])
  const [inputValue, setInputValue] = useState('')
  const [message, setMessage] = useState('')
  const emailRegex =
    /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.(com|org|net|edu|gov|io|in|co\.uk)$/i

  const isValidEmail = (email: string) => emailRegex.test(email)
  const addEmail = (raw: string) => {
    const e = raw.trim().toLowerCase()
    if (isValidEmail(e) && !emails.includes(e)) {
      setEmails((prev) => [...prev, e])
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setInputValue(value)
    const parts = value.split(/[,\s;]+/).filter(Boolean)
    if (parts.length > 1) {
      parts.forEach(addEmail)
      setInputValue('') // clear after tokenizing
      return
    }
    if (isValidEmail(value)) {
      addEmail(value)
      setInputValue('')
    }
  }

  const removeEmail = (index: number) => {
    setEmails(emails.filter((_, i) => i !== index))
  }

  return (
    <div className={`${styles.container_form} p-4`}>
      <h4 className="text-center fw-medium fs-24">
        Invite Peers to Share Insights
      </h4>
      <p className="text-center fw-medium fs-18 mb-4">
        Add emails to invite peers for feedback
      </p>

      <div className={styles['main-container']}>
        <div className={styles['chip-input-container']}>
          {emails.map((email, index) => (
            <span key={index} className={styles['chip']}>
              {email}
              <button
                type="button"
                className={styles['chip-close']}
                onClick={() => removeEmail(index)}
              >
                ✕
              </button>
            </span>
          ))}
          <input
            type="text"
            value={inputValue}
            onChange={handleChange}
            className="fw-medium fs-20"
            placeholder="Enter Email Address (with option to add multiple)"
          />
        </div>

        {emails.length < 2 && (
          <textarea
            placeholder="Enter your message here"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={4}
          />
        )}
      </div>
      <div className="d-flex justify-content-center gap-4">
        <button
          onClick={onCancel}
          className="act-btn act-border-pri-info px-5 py-0 fs-14 fw-medium"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="act-btn act-btn-primary px-5 fs-14 fw-medium"
          onClick={onSend}
          disabled={emails.length === 0}
        >
          Send request
        </button>
      </div>
    </div>
  )
}

export default InvitePeersForm
