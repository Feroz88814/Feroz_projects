/* eslint-disable no-unused-vars */
// components/CustomTabs.tsx
import React, { ReactNode, useEffect, useRef, useState } from 'react'
import CustomCard from '../../Common/Cards'
import styles from '../dashboard/Tabsdasboard/tabsdashboard.module.scss'
import ChartIcon from '../dashboard/Svg/chartIcon'
import TimeCircleIcon from '../dashboard/Svg/timeCircle'
import { Nav } from 'react-bootstrap'
import { useWindowSize } from '../../Common/Methods'

interface TabData {
  content?: ReactNode
  title: string
  description?: string
  number?: any
  key?: any
}

interface CustomTabsProps {
  tabsData: TabData[]
  onTabSelect: (index: number) => void
  layout?: 'buttonTabs' | 'horizontal' | 'normal' | 'navLink'
  selectedTab?: any
  containerid?: any
  download?: any
}

const CustomTabs: React.FC<CustomTabsProps> = ({
  tabsData,
  onTabSelect,
  layout = 'vertical',
  selectedTab,
  containerid,
  download,
}) => {
  const [activeTab, setActiveTab] = useState(0)
  const tabRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const handleTabSelect = (index: number) => {
    setActiveTab(index)
    onTabSelect(index)
  }

  const { width } = useWindowSize()
  const isDesktop = width >= 768

  useEffect(() => {
    if (selectedTab === 2 || selectedTab === 1) {
      const element = document.getElementById('myaccount-tab-#personal')
      if (element) {
        element.classList.remove('active')
      }
    }
    selectedTab && setActiveTab(selectedTab)

    if (tabRefs.current[selectedTab]) {
      tabRefs.current[selectedTab]?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      })
    }
  }, [selectedTab])
  return (
    <>
      {layout === 'navLink' ? (
        <Nav className="myaccount_tabs act-nav-tabli">
          {tabsData.map((tab, index) => (
            <Nav.Item key={index}>
              <Nav.Link
                ref={(el: any) => (tabRefs.current[index] = el)}
                className={index === selectedTab ? 'active' : ''}
                href={`#${tab.key}`}
                onClick={() => handleTabSelect(index)}
              >
                {tab.title}
              </Nav.Link>
            </Nav.Item>
          ))}
        </Nav>
      ) : (
        <div
          className={`${
            layout === 'buttonTabs'
              ? styles['act-buttonTabs-container']
              : layout === 'horizontal'
                ? styles['act-cardtab-list-horizontal']
                : styles['act-cardtab-list']
          }`}
          id={containerid}
        >
          {tabsData.map((tab, index) => (
            <div
              key={`customCard_${index}`}
              className={`act-cardtab-container ${
                activeTab === index ? 'active' : ''
              }`}
              onClick={() => handleTabSelect(index)}
              id={index + 'download'}
            >
              {layout === 'buttonTabs' ? (
                <button
                  className={`${
                    activeTab === index ? 'act-btn' : 'act-btn-in'
                  } act-border-gray py-2 ${styles['act-btntab-item']}`}
                  onClick={() => onTabSelect(index)}
                  // disabled={tab.title === 'History' ? true : false}
                >
                  {isDesktop && <span>{tab.title}</span>}

                  {tab.title === 'Current' && (
                    <ChartIcon
                      color={activeTab === index ? '#ffffff' : '#111113'}
                    />
                  )}
                  {tab.title === 'History' && (
                    <TimeCircleIcon
                      color={activeTab == index ? '#ffff' : '#111113'}
                    />
                  )}
                </button>
              ) : layout === 'horizontal' ? (
                isDesktop ? (
                  <CustomCard
                    title={tab.title}
                    description={tab.description || ''}
                    cardType="insights"
                  />
                ) : (
                  <CustomCard
                    title={tab.title}
                    description={tab.description || ''}
                    cardType="insights"
                    collapsible={download ? false : true}
                    isOpen={download ? true : activeTab === index}
                    onClick={() =>
                      setActiveTab(activeTab === index ? -1 : index)
                    }
                    content={tab.content}
                    download={download}
                  />
                )
              ) : /* 'normal' layout option */
              isDesktop ? (
                <CustomCard
                  title={tab.title}
                  description={tab.description || ''}
                  number={tab.number || ''}
                  cardType="dashboard"
                />
              ) : (
                <CustomCard
                  title={tab.title}
                  description={tab.description || ''}
                  number={tab.number || ''}
                  cardType="dashboard"
                  collapsible
                  isOpen={activeTab === index}
                  onClick={() => setActiveTab(activeTab === index ? -1 : index)}
                  content={tab.content}
                />
              )}
            </div>
          ))}
        </div>
      )}
    </>
  )
}

export default CustomTabs
