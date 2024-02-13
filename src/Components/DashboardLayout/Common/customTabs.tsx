/* eslint-disable no-unused-vars */
// components/CustomTabs.tsx
import React, { useState } from 'react';
import CustomCard from '../../Common/Cards';
import styles from '../dashboard/Tabsdasboard/tabsdashboard.module.scss';

interface TabData {
  title: string;
  description: string;
  number: any;
}

interface CustomTabsProps {
  tabsData: TabData[];
  onTabSelect: (index: number) => void;
}

const CustomTabs: React.FC<CustomTabsProps> = ({ tabsData, onTabSelect }) => {
  const [activeTab, setActiveTab] = useState(0);

  const handleTabSelect = (index: number) => {
    setActiveTab(index);
    onTabSelect(index);
  };

  return (
    <div className="custom-tabs">
      <div className={`${styles['act-cardtab-list']}`}>
        {tabsData.map((tab, index) => (
          <div
            key={`customCard_${index}`}
            className={`custom-card ${activeTab === index ? 'active' : ''}`}
            onClick={() => handleTabSelect(index)}
          >
            <CustomCard
              title={tab.title}
              description={tab.description}
              number={tab.number}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomTabs;
