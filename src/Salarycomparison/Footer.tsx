import React from 'react'
import { useSelector } from 'react-redux'
import styles from '../Salarycomparison/Common/footer.module.scss'
import { CommonContext } from '../Components/Common/GlobalContext'

interface FooterProps {
  selectedCount?: number
  totalCount?: number
  onMakePayment: () => void
  disabled?: boolean
}

// Import the actual RootState from your store
import { RootState } from '../stores/slices/configureStore' // Adjust path as needed

const Footer: React.FC<FooterProps> = ({
  selectedCount = 0,
  totalCount = 10,
  onMakePayment,
  disabled = false,
}) => {
  const { userLoggedIn } = React.useContext(CommonContext)

  const isExpanded = useSelector(
    (state: RootState) => state.sidebar?.isExpanded ?? false,
  )

  return (
    <footer className={styles.act_footer}>
      <div
        className={`${styles.footer_content} ${
          userLoggedIn ? styles.userLoggedIn : ''
        } ${userLoggedIn && isExpanded ? styles.sidebarExpanded : ''}`}
      >
        <span className={styles.footer_text}>
          {selectedCount}/{totalCount} Companies Selected
        </span>
        <button
          disabled={disabled}
          className={`${styles.footer_btn} ${
            disabled ? styles.footer_btn_disabled : ''
          }`}
          onClick={onMakePayment}
        >
          Make Payment →
        </button>
      </div>
    </footer>
  )
}

export default Footer
