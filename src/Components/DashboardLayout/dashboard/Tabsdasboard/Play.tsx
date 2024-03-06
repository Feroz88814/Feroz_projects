import React, { useState } from 'react'
import CustomTabs from '../../Common/customTabs';
// import CustomCard from '../../../Common/Cards';
import styles from './tabsdashboard.module.scss';
import Content1 from '../Tabscontent/Play/Content1';
import Content2 from '../Tabscontent/Play/Content2';
import Content3 from '../Tabscontent/Play/Content3';


const tabsData = [
  {
    title: 'Size by Revenue',
    description: 'Your company revenue, compared to companies in your sector.',
    number: "$365B"
  },
  {
    title: 'Size by Employees',
    description: 'Your company employees, compared to companies in your sector.',
    number: "5K"
  },
  {
    title: 'Time in role',
    description: 'Your time in role compared to your peers in companies similar to yours in revenue.',
    number: "15Yrs"
  },
];

// Tab components
const Tab1Content: React.FC = () => <div><Content1 /></div>;
const Tab2Content: React.FC = () => <div><Content2 /></div>;
const Tab3Content: React.FC = () => <div><Content3 /></div>;

const tabComponents = [Tab1Content, Tab2Content, Tab3Content];

const PlayContent = () => {
  const [activeTab, setActiveTab] = useState(0);
  const TabContentComponent = tabComponents[activeTab];

  const handleTabSelect = (index: number) => {
    console.log(`Selected tab index: ${index}`);
    setActiveTab(index);
  };


  return (
    <div className={`${styles['act-tabs-grid']}`}>
      <CustomTabs tabsData={tabsData} onTabSelect={handleTabSelect} />
      {/* tabs cntent */}
      <div className={`${styles['act-cardtab-content']} act-border-rec`}>
       {TabContentComponent && <TabContentComponent />}
      </div>
    </div>
  )
}
export default PlayContent;