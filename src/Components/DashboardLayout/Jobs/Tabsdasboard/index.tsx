import React, { lazy } from 'react';
import MyTabsComponent from '../../../Common/navTabs';

const ActiveContent = lazy(() => import('./Active'));
const ClosedContent = lazy(() => import('./Closed'));

const tabsData = [
  { eventKey: 'Active', title: 'Active', component: ActiveContent },
  { eventKey: 'Closed', title: 'Closed', component: ClosedContent },
];

const TabsDasboard: React.FC = () => {
  return (
    <div className='act-tabswrap'>
      <MyTabsComponent tabs={tabsData} />
    </div>
  );
};

export default TabsDasboard;
