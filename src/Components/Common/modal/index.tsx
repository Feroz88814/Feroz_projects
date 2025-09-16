import React from 'react'
import { Modal } from 'react-bootstrap'

interface CustomModalProps {
  isOpen: boolean
  closeModal: () => void
  content: React.ReactNode
  size?: 'sm' | 'lg' | 'xl' | undefined
  title?: string
  dynamicClass?: string
  backdrop?: boolean | 'static'
  keyboard?: boolean
}

const CustomModal: React.FC<CustomModalProps> = ({
  isOpen,
  closeModal,
  content,
  size,
  title,
  dynamicClass,
  backdrop,
  keyboard,
}) => {
  return (
    <Modal
      className={dynamicClass}
      show={isOpen}
      onHide={closeModal}
      size={size}
      centered
      backdrop={backdrop}
      keyboard={keyboard}
    >
      <Modal.Title>{title}</Modal.Title>
      <Modal.Body>{content}</Modal.Body>
    </Modal>
  )
}

export default CustomModal
