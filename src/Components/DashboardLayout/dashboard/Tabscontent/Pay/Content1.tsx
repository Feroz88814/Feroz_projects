import React, { useState } from 'react'
import HeadingComponent from '../../../Common/Title';
import CustomTabs from '../../../Common/customTabs';
import styles from '../../Tabsdasboard/tabsdashboard.module.scss';
import AnimatedGaugeChart from '../../../../Common/SpeedMeter/AnimatedGaugeChart';
import BarChart from '../../../../Common/BarGraph/BarChart';

const tabsData = [
  { title: 'Current' },
  { title: 'History' },
];

const Content1 = () => {
  const [activeTab, setActiveTab] = useState(0);

  const handleTabSelect = (index: number) => {
    console.log(`Button ${index + 1} selected: ${tabsData[index].title}`);
    setActiveTab(index);
  };

  return (
    <div>
      <div className={`${styles['act-flex-inline']} mb-md-4`}>
        <HeadingComponent title="Size by Revenue" subTitle={true} />
        <CustomTabs tabsData={tabsData} onTabSelect={handleTabSelect}  layout="buttonTabs"/>
      </div>
      <div className={`${styles['act-tchart-maincontent']} mx-auto py-md-4`}>
        {activeTab === 0 && (
          <>
             <HeadingComponent title="Size of your company by Employees" chartTitle={true} />
             <AnimatedGaugeChart />
          </>
        )}
        {activeTab === 1 && (
          <>
            <HeadingComponent title="Company size by Employees" chartTitle={true} />
            <BarChart value="5" min={20} max={100} />
          </>
        )}
        <span className='act-chart-tagline'>Based on data of public companies</span>
      </div>
    </div>
  )
}
export default Content1;
