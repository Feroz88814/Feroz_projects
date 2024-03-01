import React, { useState, Suspense, useEffect } from 'react'
import { Tabs, Tab } from 'react-bootstrap'
import styles from './navTabs.module.scss'

interface TabData {
  eventKey: string
  title: string
  component: React.LazyExoticComponent<React.ComponentType<any>>
}

interface MyTabsComponentProps {
  tabs: TabData[]
}

const MyTabsComponent: React.FC<MyTabsComponentProps> = ({ tabs }) => {
  const storedTabKey = localStorage.getItem('tabKeys')
  const [activeKey, setActiveKey] = useState(tabs[0]?.eventKey)

  const handleTabSelect = (key: string | null) => {
    console.log('keys---', key)

    if (key) {
      localStorage.setItem('tabKeys', key)
      setActiveKey(key)
    }
  }
  useEffect(() => {
    if (storedTabKey) {
      setActiveKey(storedTabKey)
    }
  }, [storedTabKey])
  return (
    <Tabs
      className={`${styles.navTabs} act-nav-tablines`}
      activeKey={activeKey}
      onSelect={handleTabSelect}
    >
      {tabs.map((tab) => (
        <Tab
          className="hello"
          key={tab.eventKey}
          eventKey={tab.eventKey}
          title={tab.title}
        >
          <Suspense fallback={<div>Loading...</div>}>
            {tab.component && <tab.component data={tab.eventKey} />}
          </Suspense>
        </Tab>
      ))}
    </Tabs>
  )
}

export default MyTabsComponent
