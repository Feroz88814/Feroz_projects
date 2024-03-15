import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import HeadingComponent from '../../../Common/Title';
import CustomTabs from '../../../Common/customTabs';
import styles from '../../Tabsdasboard/tabsdashboard.module.scss';

const AnimatedGaugeChart = dynamic(() => import('../../../../Common/SpeedMeter/AnimatedGaugeChart'), { ssr: false });
const BarChart = dynamic(() => import('../../../../Common/BarGraph/BarChart'), { ssr: false });

const Content1 = () => {
  const [activeTab, setActiveTab] = useState(0);

  const handleTabSelect = (index: number) => {
    console.log(`Button ${index + 1} selected: ${tabsData[index].title}`);
    setActiveTab(index);
  };

  const tabsData = [
    { title: 'Current', content: <AnimatedGaugeChart dataSet={0} containerId="sizeRevenue" /> },
    { title: 'History', content: <BarChart value={30} min={0} max={100} containerId="playbar" /> }
  ];

  return (
    <div>
      <div className={`${styles['act-flex-inline']} mb-md-4`}>
        <HeadingComponent title="MA Index" subTitle={true} />
        <CustomTabs
          tabsData={tabsData}
          onTabSelect={handleTabSelect}
          layout="buttonTabs"
        />
      </div>

      {/* Tabs content */}
      <div className={`${styles['act-tchart-maincontent']} mx-auto py-md-4`}>
        {activeTab === 0 && (
          <>
            <HeadingComponent title="Market Attractiveness" chartTitle={true} />
            <AnimatedGaugeChart dataSet={0} containerId="sizeRevenue" />
          </>
        )}
        {activeTab === 1 && (
          <div className={`${styles['act-tchart-maincontent']} mx-auto py-md-4`}>
            <HeadingComponent title="Market Attractiveness" chartTitle={true} />
            <div className={styles['act-barchart-wrap']}>
              <BarChart value={30} min={0} max={100} containerId="playbar" />
            </div>
          </div>
        )}
        <span className="act-chart-tagline">Based on data of public companies</span>
      </div>
    </div>
  );
};

export default Content1;
