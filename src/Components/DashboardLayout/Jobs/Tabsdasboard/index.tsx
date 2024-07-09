import React, { lazy } from 'react'
import MyTabsComponent from '../../../Common/navTabs'
import ModalOverlay from '../../../../Onboarding/Common/screenOverlay'
import Image from 'next/image'
import settingsIcon from '../../../../../public/images/svg/dashboard/settings.svg'
import Link from 'next/link'
import { useWindowSize } from '../../../Common/Methods'

const ActiveContent = lazy(() => import('./Active'))
const ClosedContent = lazy(() => import('./Closed'))

const tabsData = [
  { eventKey: 'Active', title: 'Active', component: ActiveContent },
  { eventKey: 'Closed', title: 'Closed', component: ClosedContent },
]

const TabsDasboard: React.FC = () => {
  const [loading, setLoading] = React.useState(false)

  const { width } = useWindowSize()

  return (
    <div className="act-tabswrap">
      {width > 768 && (
        <Link
          href="/jobPreference"
          style={{ marginBottom: '-42px', marginRight: '3.2rem' }}
          className="act-btn act-border act-border-gray d-flex ms-auto mb-n2 w-fit"
        >
          <Image src={settingsIcon} alt="download icon" />
          <span>Preferences</span>
        </Link>
      )}
      <MyTabsComponent tabs={tabsData} setLoading={setLoading} />
      {loading && <ModalOverlay />}
    </div>
  )
}

export default TabsDasboard
