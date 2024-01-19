// pages/onboarding/role/[role].tsx
import React from 'react';
import { useRouter } from 'next/router';
import styles from '../../Onboarding/Common/Onboarding.module.scss';
import CEOPage from '../../Onboarding/Ceo';
import CLevelSuccessor from '../../Onboarding/cLevelSuccessor';
import CsuiteExecutive from '../../Onboarding/cSuiteExecutive';
import Leftvideo from "../../Onboarding/Common/leftVideo";

const RolePage = () => {
  const router = useRouter();
  const { role } = router.query;
  console.log('Selected Role:', role);

  // Render the appropriate components based on the role
  const renderRoleSpecificComponents = () => {
    switch (role) {
      case 'CEO':
        return <CEOPage />;
      case 'CSuiteExecutive':
        return <CsuiteExecutive />;
        case 'CLevelSuccessor':
        return <CLevelSuccessor />;
      default:
        return <p>Invalid role</p>;
    }
  };

  return <div className={styles.act_gridsplit}>
      <Leftvideo />
      {renderRoleSpecificComponents()}
    </div>;
};

export default RolePage;
