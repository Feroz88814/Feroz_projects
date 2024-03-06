import React, { useState } from 'react'
import CustomTabs from '../../Common/customTabs';
// import CustomCard from '../../../Common/Cards';
import styles from './tabsdashboard.module.scss';
import Content1 from '../Tabscontent/Pay/Content1';
import Content2 from '../Tabscontent/Pay/Content2';
import Content3 from '../Tabscontent/Pay/Content3';
import ChartIcon from '../Svg/chartIcon';



const tabsData = [
  {
    title: 'MA Index',
    description: 'Your Market Attractiveness based on pay, performance and size of your current role..',
    number: "45.5"
  },
  {
    title: 'PV Index',
    description: 'Your pay matched with performance in your sector.',
    number: "25"
  },
  {
    title: 'PM Index',
    description: 'Your pay matched with companies similar in size to your company.',
    number: "87"
  },
];

// Tab components
const Tab1Content: React.FC = () => <div><Content1 /></div>;
const Tab2Content: React.FC = () => <div><Content2 /></div>;
const Tab3Content: React.FC = () => <div><Content3 /></div>;

const tabComponents = [Tab1Content, Tab2Content, Tab3Content];


const PayContent = () => {
  const [activeTab, setActiveTab] = useState(0);
  const TabContentComponent = tabComponents[activeTab];

  const handleTabSelect = (index: number) => {
    console.log(`Selected tab index: ${index}`);
    setActiveTab(index);
  };

  return (
    <div className={`${styles['act-tabs-grid']}`}>
      <div>
      <CustomTabs tabsData={tabsData} onTabSelect={handleTabSelect} />
      <button className={`${styles.more_btn} w-100 act-btn act-btn-primary`}>More Insights <ChartIcon color={ '#ffffff'} /></button>
      </div>
      {/* tabs cntent */}
      <div className={`${styles['act-cardtab-content']} act-border-rec`}>
       {TabContentComponent && <TabContentComponent />}
      </div>
    </div>
  )
}
export default PayContent;