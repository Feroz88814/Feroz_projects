/* eslint-disable react/no-children-prop */
// pages/dashboard.js
import React from 'react';
import { useRouter } from 'next/router';
import DashboardLayout from '../Components/DashboardLayout';
import Insights from '../Components/DashboardLayout/Insights';
import Portfolio from '../Components/DashboardLayout/Portfolio';
import News from '../Components/DashboardLayout/News';

const DashboardPage = () => {
  const router = useRouter();
  const { slug } = router.query;

  const getPageContent = () => {
    switch (slug) {
      case 'insights':
        return <Insights />;
      case 'portfolio':
        return <Portfolio />;
      case 'news':
        return <News />;
      default:
        return <DashboardLayout  />;
    }
  };

  return (
    <>
      {getPageContent()}
    </>
  );
};

export default DashboardPage;
