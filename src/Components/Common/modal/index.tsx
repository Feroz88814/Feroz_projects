import React from 'react'
import { Modal } from 'react-bootstrap'

interface CustomModalProps {
  isOpen: boolean
  closeModal: () => void
  content: React.ReactNode
  size?: 'sm' | 'lg' | 'xl' | undefined
  title?: string
  dynamicClass?: string
}

const CustomModal: React.FC<CustomModalProps> = ({
  isOpen,
  closeModal,
  content,
  size,
  title,
  dynamicClass,
}) => {
  return (
    <Modal
      className={dynamicClass}
      show={isOpen}
      onHide={closeModal}
      size={size}
      centered
    >
      <Modal.Title>{title}</Modal.Title>
      <Modal.Body className="p-0">{content}</Modal.Body>
    </Modal>
  )
}

export default CustomModal
