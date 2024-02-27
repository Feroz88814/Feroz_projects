import React, { lazy } from 'react';
import MyTabsComponent from '../../../Common/navTabs';

const PlayContent = lazy(() => import('./Play'));
const PeformanceContent = lazy(() => import('./Peformance'));
const PayContent = lazy(() => import('./Pay'));
const SeeAllContent = lazy(() => import('./seeAll'));

const tabsData = [
  { eventKey: 'Play', title: 'Play', component: PlayContent },
  { eventKey: 'Performance', title: 'Performance', component: PeformanceContent },
  { eventKey: 'Pay', title: 'Pay', component: PayContent },
  { eventKey: 'See All', title: 'See All', component: SeeAllContent },
];

const TabsDasboard: React.FC = () => {
  return (
    <div className='act-tabswrap'>
      <MyTabsComponent tabs={tabsData} />
    </div>
  );
};

export default TabsDasboard;
