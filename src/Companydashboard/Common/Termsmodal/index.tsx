import React from 'react'
import Modal from 'react-bootstrap/Modal'
import Image from 'next/image'
import PropTypes from 'prop-types'
import styles from '../../../Companydashboard/dashboard/dashboard.module.scss'
import Link from 'next/link'
import { Form } from 'react-bootstrap'

interface TermsModalProps {
  show: boolean
  // eslint-disable-next-line no-unused-vars
  onClose: (selectedRadioOption: string) => void

  headingContent: any | string[]
  content: React.ReactNode | { id: number; label: string }[]
  buttonText: string
  showCloseSearchButton?: boolean
  // eslint-disable-next-line no-unused-vars
  handleRadioChange: (event: React.ChangeEvent<HTMLInputElement>) => void
}

const TermsModal: React.FC<TermsModalProps> = ({
  show,
  onClose,
  headingContent,
  content,
  buttonText,
  showCloseSearchButton = true,
  handleRadioChange,
}) => {
  const [selectedRadioOption, setSelectedRadioOption] =
    React.useState<string>('')
  const [validationError, setValidationError] = React.useState<string | null>(
    null,
  )
  const getModalContent = () => {
    if (Array.isArray(content)) {
      return (
        <div className={`${styles['radio-options']} mx-5 d-grid gap-3`}>
          {content.map((option: any) => (
            <label key={option.id}>
              <input
                type="radio"
                id={option.id}
                name="radioOptions"
                className={`${styles['act_radio_group']}`}
                onChange={(event) => {
                  handleRadioChange(event)
                  setSelectedRadioOption(event.target.id)
                }}
              />
              <span className="mx-3 fs-18">{option.label}</span>
            </label>
          ))}

          <div>
            <Form.Group controlId="exampleForm.ControlTextarea1">
              <Form.Control as="textarea" style={{ borderRadius: '10px' }} />
            </Form.Group>
          </div>
        </div>
      )
    } else {
      return <div className={styles['modal-content']}>{content}</div>
    }
  }

  const handleCloseSearch = () => {
    if (showCloseSearchButton && !selectedRadioOption) {
      setValidationError('Please select a reason') // Set validation error if no radio button is selected
      return
    }

    onClose(selectedRadioOption)
  }
  return (
    <Modal
      show={show}
      onHide={() => onClose('')}
      centered
      size="lg"
      dialogClassName={`${styles['custom-modal']}`}
      backdrop="static"
      keyboard={false}
    >
      {/* Header Image */}
      {Array.isArray(headingContent) ? (
        <div className="heading-content fs-20 fw-medium m-5">
          {headingContent.map((line, index) => (
            <p key={index} className="text-center">
              {line}
            </p>
          ))}
        </div>
      ) : (
        <div>
          <Image
            src={headingContent}
            alt="Header Image"
            width={690}
            height={211}
          />
        </div>
      )}

      <Modal.Body>
        {getModalContent()}
        {validationError && (
          <div className="text-danger mt-2 mx-5 d-flex justify-content-end">
            <small>{validationError}</small>
          </div>
        )}
      </Modal.Body>

      <Modal.Footer className={`${styles['footer-content']} gap-4`}>
        {showCloseSearchButton && (
          <Link className="act-btn act-border-pri-info px-5" href="#">
            <span onClick={() => onClose('')}>Cancel</span>
          </Link>
        )}
        <button
          className={`act-btn act-btn-primary fs-16 mt-0 px-5`}
          onClick={handleCloseSearch}
        >
          {buttonText}
        </button>
      </Modal.Footer>
    </Modal>
  )
}

TermsModal.propTypes = {
  show: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  headingContent: PropTypes.any.isRequired,
  content: PropTypes.node.isRequired,
  buttonText: PropTypes.string.isRequired,
}

export default TermsModal
