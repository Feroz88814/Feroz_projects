// pages/onboarding/ceo.tsx
import React from 'react';
import styles from '../../Onboarding/Common/Onboarding.module.scss';

const CLevelSuccessor: React.FC = () => {
  return (
    <div className={styles.act_onboardContent}>
      <h1 className={styles.act_onboardtitle}>My direct manager is:</h1>
      {/* Add CEO-specific content here */}
    </div>
  );
};

export default CLevelSuccessor;
