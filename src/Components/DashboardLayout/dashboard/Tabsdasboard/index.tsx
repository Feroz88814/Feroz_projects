import React, { lazy } from 'react'
import MyTabsComponent from '../../../Common/navTabs'
import ExistinguserTitle from '../../../../Salarycomparison/Common/ExistinguserTitle'
// import { useWindowSize } from '../../../Common/Methods'

const PlayContent = lazy(() => import('./Play'))
const PeformanceContent = lazy(() => import('./Peformance'))
const PayContent = lazy(() => import('./Pay'))
const SeeAllContent = lazy(() => import('./seeAll'))

const tabsData = [
  { eventKey: 'Play', title: 'Level', component: PlayContent },
  {
    eventKey: 'Performance',
    title: 'Performance',
    component: PeformanceContent,
  },
  { eventKey: 'Pay', title: 'Pay', component: PayContent },
  { eventKey: 'See All', title: 'See All', component: SeeAllContent },
]

const TabsDasboard = ({ data, activeTabs, setLoading, setId, name }: any) => {
  // const { width } = useWindowSize()

  // const desktopWidthThreshold = 768
  // const isDesktop = width >= desktopWidthThreshold
  return (
    <div className="act-tabswrap">
      <div className='p-4'>
        <ExistinguserTitle />
      </div>

      <MyTabsComponent
        tabs={tabsData}
        dataset={data}
        activeTabs={activeTabs}
        setLoading={setLoading}
        setId={setId}
        name={name}
      />
    </div>
  )
}

export default TabsDasboard
