import React, { lazy } from 'react'
import MyTabsComponent from '../../../Common/navTabs'
import { useWindowSize } from '../../../Common/Methods'

const PlayContent = lazy(() => import('./Play'))
const PeformanceContent = lazy(() => import('./Peformance'))
const PayContent = lazy(() => import('./Pay'))
const SeeAllContent = lazy(() => import('./seeAll'))

const tabsData = [
  { eventKey: 'Play', title: 'Play', component: PlayContent },
  {
    eventKey: 'Performance',
    title: 'Performance',
    component: PeformanceContent,
  },
  { eventKey: 'Pay', title: 'Pay', component: PayContent },
  // { eventKey: 'See All', title: 'See All', component: SeeAllContent },
]

const TabsDasboard = ({ data, activeTabs, setLoading, setId, name }: any) => {
  const { width } = useWindowSize()

  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold
  return (
    <div className="act-tabswrap">
      <MyTabsComponent
        tabs={
          isDesktop
            ? tabsData.concat({
                eventKey: 'See All',
                title: 'See All',
                component: SeeAllContent,
              })
            : tabsData
        }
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
