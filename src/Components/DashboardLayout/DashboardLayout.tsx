import React, { ReactNode } from 'react';
// import SideNavigation from './SideNavigation';
import styles from '../../Components/DashboardLayout/dashboardLayout.module.scss';
import SideNavigation from './SideNavigation';
import NavbarCustom from './navbarCustom';
import { useRemoveBodyBorder } from '../Common/Methods';
// import AuthorFig from "../../../../public/images/dashboard/admin-profile.png"


interface DashboardLayoutProps {
  children?: ReactNode;
}

interface NavbarCustomProps {
  authorName: string;
  authorDesignation: string;
}

const authorName = 'John Doe';
const authorDesignation = 'Chief Executive Officer';

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  useRemoveBodyBorder()

  const navbarCustomProps: NavbarCustomProps = {
    authorName,
    authorDesignation,
  };

  return (
      <div className={styles.act_dashboardwraper}>
        <NavbarCustom {...navbarCustomProps} />
        <SideNavigation />
        <div className={`${styles.act_dashboard_contentpage} act-sideexpand`}>{children}</div>
      </div>
  );
};

export default DashboardLayout;
