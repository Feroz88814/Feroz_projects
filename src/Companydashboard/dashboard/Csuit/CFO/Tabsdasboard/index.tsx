import React, { lazy } from 'react'
// import MyTabsComponent from '../../Common/navTabs';
import MyTabsComponent from '../../../../../Companydashboard/Common/navTabs'
const AllCfo = lazy(() => import('./AllCfo'))
const Interview = lazy(() => import('./Interview'))
const Shortlisted = lazy(() => import('./Shortlisted'))
const Selected = lazy(() => import('./Selected'))
const Declined = lazy(() => import('./Offerdecline'))

const tabsData = [
  {
    eventKey: 'All CFO’s',
    title: 'All CFO’s (25)',
    component: AllCfo,
  },
  {
    eventKey: 'Shortlisted',
    title: 'Shortlisted (5)',
    component: Shortlisted,
  },
  {
    eventKey: 'Interview',
    title: 'Interview (3)',
    component: Interview,
  },
  {
    eventKey: 'Selected',
    title: 'Selected',
    component: Selected,
  },
  {
    eventKey: 'Offer Declined',
    title: 'Offer Declined',
    component: Declined,
  },
]
interface TabsDasboardProps {
  onTabChange: (key: string) => void
}
const TabsDasboard: React.FC<TabsDasboardProps> = ({ onTabChange }) => {
  return (
    <div className="act-tabswrap">
      <MyTabsComponent tabs={tabsData} onTabChange={onTabChange} />
    </div>
  )
}

export default TabsDasboard
