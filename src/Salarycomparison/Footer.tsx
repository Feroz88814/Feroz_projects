import React from 'react';
import styles from '../Salarycomparison/Common/footer.module.scss';
import { CommonContext } from '../Components/Common/GlobalContext';

interface FooterProps {
  selectedCount?: number;
  totalCount?: number;
  onMakePayment: () => void;
  disabled?: boolean;
}

const Footer: React.FC<FooterProps> = ({
  selectedCount = 0,
  totalCount = 10,
  onMakePayment,
  disabled = false,
}) => {
  const { userLoggedIn } = React.useContext(CommonContext);

  return (
    <footer className={styles.act_footer}>
      <div className={`${styles.footer_content} ${userLoggedIn ? styles.userLoggedIn : ''}`}>
        <span className={styles.footer_text}>
          {selectedCount}/{totalCount} Companies Selected
        </span>
        <button
          disabled={disabled}
          className={`${styles.footer_btn} ${disabled ? styles.footer_btn_disabled : ''}`}
          onClick={onMakePayment}
        >
          Make Payment →
        </button>
      </div>
    </footer>
  );
};

export default Footer;