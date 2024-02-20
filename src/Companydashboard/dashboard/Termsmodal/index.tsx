// TermsModal.tsx
import Modal from 'react-bootstrap/Modal'
import Button from 'react-bootstrap/Button'
import Image from 'next/image'
import TermsImage from '../../../../public/images/dashboard/modal_img.png'
import styles from '../../../Companydashboard/dashboard/dashboard.module.scss'
interface TermsModalProps {
  onClose: () => void
}

const TermsModal: React.FC<TermsModalProps> = ({ onClose }) => {
  return (
    <Modal
      show={true}
      onHide={onClose}
      centered
      size="lg"
      dialogClassName={`${styles['custom-modal']}`}
      backdrop="static"
      keyboard={false}
    >
      {/* You can replace the placeholder image with your desired header image */}

      <Image src={TermsImage} alt="Header Image" width={690} height={211} />

      <Modal.Body>
        <ol className={`${styles['custom-list']}`}>
          <li>
            You agree to pay a fee of $60,000.00, when you offer the CFO job,
            within one year of starting this search, to any leader on the
            Actualized candidate list.
          </li>
          <li>
            If a leader, after accepting your offer, does not join, or leaves
            within six months, you can start another search, free of charge, for
            the same role.
          </li>
          <li>
            You agree not to share any information about candidates with any
            other organization at any time.
          </li>
          <li>For best results, search exclusively on Actualized.</li>
        </ol>
      </Modal.Body>
      <Modal.Footer className={`${styles['footer-content']}`}>
        <Button
          variant="primary"
          className={`${styles['footer-btn-1']}`}
          onClick={onClose}
        >
          Accept & Start Search
        </Button>
      </Modal.Footer>
    </Modal>
  )
}

export default TermsModal
