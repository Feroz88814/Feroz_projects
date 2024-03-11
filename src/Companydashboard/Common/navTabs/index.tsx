import React, { useState, Suspense, useEffect } from 'react'
import { Tabs, Tab } from 'react-bootstrap'
import styles from './navTabs.module.scss'
// import Link from 'next/link'
interface TabData {
  eventKey: string
  title: string
  component: React.LazyExoticComponent<React.ComponentType<any>>
}

interface MyTabsComponentProps {
  tabs: TabData[]
  // eslint-disable-next-line no-unused-vars
  onTabChange: (key: any) => void
}

export const getTabkey = () => {
  if (typeof window === 'undefined') {
    return null
  }

  return localStorage.getItem('tabKeys')
}

const MyTabsComponent: React.FC<MyTabsComponentProps> = ({
  tabs,
  onTabChange,
}) => {
  const storedTabKey = getTabkey()
  const [activeKey, setActiveKey] = useState(storedTabKey || tabs[0]?.eventKey)

  const handleTabSelect = (key: string | null) => {
    if (key) {
      localStorage.setItem('tabKeys', key)
      setActiveKey(key)
      onTabChange(key)
      console.log('Selected Tab Key:', key)
    }
  }
  useEffect(() => {
    if (storedTabKey) {
      setActiveKey(storedTabKey)
      onTabChange(storedTabKey)
    }
  }, [storedTabKey, onTabChange])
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
            {/* <Link className="text-center" href={''}>
              <span>See All</span>
            </Link> */}
          </Suspense>
        </Tab>
      ))}
    </Tabs>
  )
}

export default MyTabsComponent
