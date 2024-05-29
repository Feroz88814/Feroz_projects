import React, { useState, useEffect } from 'react'
import { Tabs, Tab } from 'react-bootstrap'
// import Link from 'next/link'
interface TabData {
  eventKey: string
  title: string
  component: any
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
    }
  }
  useEffect(() => {
    if (storedTabKey) {
      setActiveKey(storedTabKey)
      onTabChange(storedTabKey)
    } else onTabChange('All CFO’s')
  }, [storedTabKey, onTabChange])
  return (
    <Tabs
      className="act-nav-tablines flex-nowrap ps-4 ps-md-0"
      activeKey={activeKey}
      onSelect={handleTabSelect}
    >
      {tabs.map((tab) => {
        const tan = tab.component
        return (
          <Tab
            className="hello"
            key={tab.eventKey}
            eventKey={tab.eventKey}
            title={tab.title}
          >
            {activeKey === tab.eventKey && tan}
          </Tab>
        )
      })}
    </Tabs>
  )
}

export default MyTabsComponent
