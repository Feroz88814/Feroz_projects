import React, {  useEffect } from 'react'
import { Tabs, Tab } from 'react-bootstrap'
// import Link from 'next/link'
interface TabData {
  eventKey: string
  title: string
  component: any
  
}
interface MyTabsComponentProps {
  activeKey: string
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
  activeKey
}) => {

  // const [activeKey, setActiveKey] = useState(tabs[0]?.eventKey)

  const handleTabSelect = (key: string | null) => {
    if (key) {
      localStorage.setItem('tabKeys', key)
      // setActiveKey(key)
      onTabChange(key)
    }
  }

  useEffect(() => {
    onTabChange('All CFO’s')
  }, [])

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
