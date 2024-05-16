import React, { lazy } from 'react'
import MyTabsComponent from '../../../Common/navTabs'
import ModalOverlay from '../../../../Onboarding/Common/screenOverlay'

const ActiveContent = lazy(() => import('./Active'))
const ClosedContent = lazy(() => import('./Closed'))

const tabsData = [
  { eventKey: 'Active', title: 'Active', component: ActiveContent },
  { eventKey: 'Closed', title: 'Closed', component: ClosedContent },
]

const TabsDasboard: React.FC = () => {
  const [loading, setLoading] = React.useState(false)

  return (
    <div className="act-tabswrap">
      <MyTabsComponent tabs={tabsData} setLoading={setLoading} />
      {loading && <ModalOverlay />}
    </div>
  )
}

export default TabsDasboard
