import React, { useState, Suspense } from 'react';
import { Tabs, Tab } from 'react-bootstrap';

interface TabData {
  eventKey: string;
  title: string;
  component: React.LazyExoticComponent<React.ComponentType<any>>;
}

interface MyTabsComponentProps {
  tabs: TabData[];
}

const MyTabsComponent: React.FC<MyTabsComponentProps> = ({ tabs }) => {
  const [activeKey, setActiveKey] = useState(tabs[0]?.eventKey);

  const handleTabSelect = (key: string | null) => {
    if (key) {
      setActiveKey(key);
    }
  };

  return (
    <Tabs activeKey={activeKey} onSelect={handleTabSelect}>
      {tabs.map((tab) => (
        <Tab key={tab.eventKey} eventKey={tab.eventKey} title={tab.title}>
          <Suspense fallback={<div>Loading...</div>}>
            {tab.component && <tab.component />}
          </Suspense>
        </Tab>
      ))}
    </Tabs>
  );
};

export default MyTabsComponent;
