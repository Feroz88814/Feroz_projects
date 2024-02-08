import React, { ReactNode } from 'react';
// import SideNavigation from './SideNavigation';
import styles from '../../Components/DashboardLayout/dashboardLayout.module.scss';
import SideNavigation from './SideNavigation';
import NavbarCustom from './navbarCustom';
import { useRemoveBodyBorder } from '../Common/Methods';


interface DashboardLayoutProps {
  children?: ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  useRemoveBodyBorder()
  return (
      <div className={styles.act_dashboardwraper}>
        <NavbarCustom />
        <SideNavigation />
        <div className={`${styles.act_dashboard_contentpage} act-sideexpand`}>{children}</div>
      </div>
  );
};

export default DashboardLayout;
