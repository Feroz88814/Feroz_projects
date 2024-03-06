import React, { useState } from 'react'
import CustomTabs from '../../Common/customTabs';
// import CustomCard from '../../../Common/Cards';
import styles from './tabsdashboard.module.scss';
import Content1 from '../Tabscontent/Performance/Content1';
import Content2 from '../Tabscontent/Performance/Content2';
import Content3 from '../Tabscontent/Performance/Content3';


const tabsData = [
  {
    title: 'Revenue Growth',
    description: 'Your companys revenue growth, compared to peers in the industry group.',
    number: "35%"
  },
  {
    title: 'Profit Growth',
    description: 'Your companys profit growth, compared to peers in the industry group.',
    number: "63%"
  },
  {
    title: 'Value Growth',
    description: 'Your companys TSR growth, compared to peers in the industry group.',
    number: "56%"
  },
];

// Tab components
const Tab1Content: React.FC = () => <div><Content1 /></div>;
const Tab2Content: React.FC = () => <div><Content2 /></div>;
const Tab3Content: React.FC = () => <div><Content3 /></div>;

const tabComponents = [Tab1Content, Tab2Content, Tab3Content];

const PeformanceContent = () => {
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
export default PeformanceContent;