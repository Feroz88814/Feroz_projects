import React, { lazy } from 'react'
// import MyTabsComponent from '../../Common/navTabs';
import { useRouter } from 'next/router'
import MyTabsComponent from '../../../../../Companydashboard/Common/navTabs'
const AllCfo = lazy(() => import('./AllCfo'))
const Interview = lazy(() => import('./Interview'))
const Shortlisted = lazy(() => import('./Shortlisted'))
const Selected = lazy(() => import('./Selected'))
const Declined = lazy(() => import('./Offerdecline'))
interface TabsDasboardProps {
  // eslint-disable-next-line no-unused-vars
  onTabChange: (key: string) => void
}

const TabsDasboard: React.FC<TabsDasboardProps> = ({ onTabChange }) => {
  const router = useRouter()
  const { croles } = router.query
  const tabsData = [
    {
      eventKey: 'All CFO’s',
      title:
        croles === 'CFO'
          ? "All CFO’s' (25)"
          : croles === 'CHRO'
            ? "All CHRO's (25)"
            : "All CEO's (25)",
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
      title: 'Offer Declined (1)',
      component: Declined,
    },
  ]

  return (
    <div className="act-tabswrap">
      <MyTabsComponent tabs={tabsData} onTabChange={onTabChange} />
    </div>
  )
}

export default TabsDasboard
