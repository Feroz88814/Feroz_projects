import React, { useEffect } from 'react'
import Modal from 'react-bootstrap/Modal'
import PropTypes from 'prop-types'
import styles from '../../../Companydashboard/dashboard/dashboard.module.scss'
import { Form } from 'react-bootstrap'
import { companyUpdateSearch } from '../../../pages/api/companiesLite'
import { showToast } from '../../../Components/Common/Methods'

interface TermsModalProps {
  show: boolean
  userData?: any
  // eslint-disable-next-line no-unused-vars
  onSubmit: (selectedRadioOption: string) => void
  onCancel?: () => void
  headingContent: any | string[]
  content: React.ReactNode | { id: number; label: string }[]
  buttonText: string
  showCloseSearchButton?: boolean
  // eslint-disable-next-line no-unused-vars
  handleRadioChange: (event: React.ChangeEvent<HTMLInputElement>) => void
  accpet?: boolean
}

const TermsModal: React.FC<TermsModalProps> = ({
  show,
  onSubmit,
  userData,
  onCancel = () => {},
  headingContent,
  content,
  buttonText,
  showCloseSearchButton = true,
  handleRadioChange,
  accpet,
}) => {
  const [selectedRadioOption, setSelectedRadioOption] =
    React.useState<string>('')
  const [validationError, setValidationError] = React.useState<string | null>(
    null,
  )
  useEffect(() => {
    if (selectedRadioOption) {
      setValidationError('')
    }
  }, [selectedRadioOption])

  const getModalContent = () => {
    if (Array.isArray(content)) {
      return (
        <div className={`${styles['radio-options']} mx-5 d-grid gap-3`}>
          {content.map((option: any) => (
            <label key={option.id}>
              <input
                type="radio"
                id={option.id}
                value={option.value}
                name="radioOptions"
                className={`${styles['act_radio_group']}`}
                onChange={(event) => {
                  handleRadioChange(event)
                  setSelectedRadioOption(event.currentTarget.value)
                }}
              />
              <span className="mx-3 fs-18">{option.value}</span>
            </label>
          ))}

          <div>
            {selectedRadioOption === 'My reason is different. Here it is' && (
              <Form.Group controlId="exampleForm.ControlTextarea1">
                <Form.Control
                  as="textarea"
                  style={{ borderRadius: '10px', resize: 'none' }}
                  maxLength={2000}
                />
              </Form.Group>
            )}
          </div>
        </div>
      )
    } else {
      return <div className={styles['modal-content']}>{content}</div>
    }
  }

  const handleCloseSearch = async () => {
    const commentElement = document.getElementById(
      'exampleForm.ControlTextarea1',
    ) as HTMLInputElement
    const comment = commentElement ? commentElement.value : ''

    const reqPayload: any = {
      search_id: userData ? userData._id : '',
      search_closure_reason: selectedRadioOption,
      search_closure_comment: comment ? comment : '',
      search_status: false,
    }
    if (
      selectedRadioOption === 'My reason is different. Here it is' &&
      comment.length < 20
    ) {
      showToast('please describe your reason in not less than 20 characters')
      return
    }

    try {
      if (!accpet) {
        if (selectedRadioOption) {
          await companyUpdateSearch(reqPayload)
          onSubmit(selectedRadioOption)
        } else {
          setValidationError('Invalid reason')
        }
      } else {
        onSubmit(selectedRadioOption)
      }
    } catch (error) {
      console.error('Error updating search:', error)
    }
  }
  return (
    <Modal
      show={show}
      onHide={() => {
        onCancel()
        setSelectedRadioOption('')
      }}
      centered
      size="lg"
      dialogClassName={`${styles['custom-modal']}`}
      backdrop="static"
      keyboard={false}
    >
      {Array.isArray(headingContent) ? (
        <div className="heading-content fs-20 fw-medium m-5">
          {headingContent.map((line, index) => (
            <p key={index} className="text-center">
              {line}
            </p>
          ))}
        </div>
      ) : (
        <div className={`${styles['terms-heading']} text-center`}>
          {headingContent}
        </div>
      )}

      <Modal.Body>
        {getModalContent()}
        {validationError && (
          <div className="text-danger mt-2 mx-5 d-flex justify-content-start">
            <small>{validationError}</small>
          </div>
        )}
      </Modal.Body>

      <Modal.Footer className={`${styles['footer-content']} gap-4`}>
        {showCloseSearchButton && (
          <button
            className="act-btn act-border-pri-info px-5"
            onClick={() => {
              onCancel()
              setSelectedRadioOption('')
            }}
          >
            Cancel
          </button>
        )}
        <button
          className={`act-btn act-btn-primary fs-16 mt-0 px-5`}
          onClick={handleCloseSearch}
          // disabled={!selectedRadioOption}
        >
          {buttonText}
        </button>
      </Modal.Footer>
    </Modal>
  )
}

TermsModal.propTypes = {
  show: PropTypes.bool.isRequired,
  onSubmit: PropTypes.func.isRequired,
  headingContent: PropTypes.any.isRequired,
  content: PropTypes.node.isRequired,
  buttonText: PropTypes.string.isRequired,
}

export default TermsModal
