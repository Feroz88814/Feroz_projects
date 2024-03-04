// pages/dashboard/[slug].js
import React from 'react';
// import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import Insights from '../../Components/DashboardLayout/Insights';
// import DashboardLayout from '../../Components/DashboardLayout/DashboardLayout';
import Portfolio from '../../Components/DashboardLayout/Portfolio';
import News from '../../Components/DashboardLayout/News';
import Dashboard from '../../Components/DashboardLayout/dashboard';
import Jobs from '../../Components/DashboardLayout/Jobs';

const DashboardPage = () => {
  const router = useRouter();
  const { pageslug } = router.query;

    // Logging for debugging
    console.log('router.query:', router.query);
    console.log('slug:', pageslug);

  const getPageContent = () => {
    switch (pageslug) {
      case 'insights':
        return <Insights />;
        case 'portfolio':
        return <Portfolio />;
       case 'news':
        return <News />;
       case 'jobs':
        return <Jobs />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <>
      {getPageContent()}
    </>
  );
};

export default DashboardPage;
