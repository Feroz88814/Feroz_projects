import React from 'react'
import Image from 'next/image'
import styles from '../Common/PaymentModalContent.module.scss'
// import visaIcon from '../../public/images/payment/visa.png' // replace with your asset or SVG

interface PaymentModalContentProps {
  onClose: () => void
  onConfirm: () => void
}

const PaymentModalContent: React.FC<PaymentModalContentProps> = ({
  onClose,
  onConfirm,
}) => {
  return (
    <div className={styles.modalContent}>
      <div className={styles.header}>
        <h5>Payment Details</h5>
        <button onClick={onClose} className={styles.closeBtn}>
          ✕
        </button>
      </div>

      {/* Saved Card Section */}
      <div className={styles.section}>
        <p className={styles.sectionTitle}>Saved details</p>
        <div className={styles.cardBox}>
          <input type="radio" defaultChecked name="savedCard" />
          <div className={styles.cardInfo}>
            {/* <Image src={visaIcon} alt="Visa" width={40} height={25} /> */}
            <span>Visa **** 8243</span>
          </div>
          <span className={styles.expiry}>09/2026</span>
        </div>
      </div>

      <hr />
      <div className={styles.section}>
        <p className={styles.sectionTitle}>Payment methods</p>
        <div className={styles.methodBox}>
          <input type="radio" defaultChecked name="paymentMethod" />
          <span>Credit/Debit Card</span>
        </div>
      </div>

      {/* Action Button */}
      <button className={styles.payBtn} onClick={onConfirm}>
        Make Payment →
      </button>
    </div>
  )
}

export default PaymentModalContent
