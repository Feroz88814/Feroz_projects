// pages/onboarding/ceo.tsx
import React from 'react';
import styles from '../../Onboarding/Common/Onboarding.module.scss';

const CEOPage: React.FC = () => {
  return (
    <div className={styles.act_onboardContent}>
      <h1 className={styles.act_onboardtitle}>Industry group of my company</h1>
      {/* Add CEO-specific content here */}
    </div>
  );
};

export default CEOPage;
