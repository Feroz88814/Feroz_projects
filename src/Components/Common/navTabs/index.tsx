import React, { useState, Suspense } from 'react'
import { Tabs, Tab } from 'react-bootstrap'
import styles from './navTabs.module.scss'

interface TabData {
  eventKey: string
  title: string
  component: React.LazyExoticComponent<React.ComponentType<any>>
}

interface MyTabsComponentProps {
  tabs: TabData[]
  dataset?: any
}

const MyTabsComponent: React.FC<MyTabsComponentProps> = ({ tabs, dataset }) => {
  const [activeKey, setActiveKey] = useState(tabs[0]?.eventKey)
  const handleTabSelect = (key: string | null) => {
    if (key) {
      setActiveKey(key)
    }
  }

  return (
    <Tabs
      className={`${styles.navTabs} act-nav-tablines `}
      activeKey={activeKey}
      onSelect={handleTabSelect}
    >
      {tabs.map((tab , index) => (
        <Tab
          className="hello"
          key={tab.eventKey}
          eventKey={tab.eventKey}
          title={tab.title}
          // ref={index === tabs.length - 1 ? reference : null} // Add ref to last tab
        >
          <Suspense fallback={<div>Loading...</div>}>
            {tab.component && (     
              <div id={index === tabs.length - 1 ? "download" : " "} className='tab-content'>
                <tab.component data={tab.eventKey} dataset={dataset} />
              </div>
            )}
          </Suspense>
        </Tab>
      ))}
    </Tabs>
  )
}

export default MyTabsComponent
