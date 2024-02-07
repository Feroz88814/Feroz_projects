// components/dashboard/DashboardLayout.tsx
import React, { ReactNode } from 'react';
import SideNavigation from './SideNavigation';
import styles from '../../styles/styles.module.css';

interface DashboardLayoutProps {
  children: ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  return (
    <div className={styles.app}>
      <div className={styles.mainContainer}>
        <SideNavigation />
        <main>{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;
