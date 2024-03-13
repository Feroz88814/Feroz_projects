/* eslint-disable no-unused-vars */
// components/CustomTabs.tsx
import React, { useState } from 'react'
import CustomCard from '../../Companydashboard/Common/Cards'
// import styles from '../dashboard/Tabsdasboard/tabsdashboard.module.scss'
import styles from '../../Companydashboard/dashboard/Csuit/CFO/Tabsdasboard/tabsdashboard.module.scss'

interface TabData {
  title: string
  description?: string
  imageUrl?: any
}

interface CustomTabsProps {
  tabsData: TabData[]
  onTabSelect: (index: number) => void
  layout?: 'buttonTabs' | 'cardsVertical' | 'normal'
}

const CustomTabs: React.FC<CustomTabsProps> = ({
  tabsData,
  onTabSelect,
  layout = 'vertical',
}) => {
  const [activeTab, setActiveTab] = useState(0)

  const handleTabSelect = (index: number) => {
    setActiveTab(index)
    onTabSelect(index)
  }

  return (
    <div className="custom-tabs col-md-3">
      <div
        className={`${
          layout === 'buttonTabs'
            ? styles['act-buttonTabs-container']
            : styles['act-cardtab-list']
        }`}
      >
        {tabsData.map((tab, index) => (
          <div
            key={`customCard_${index}`}
            className={`act-cardtab-container ${
              activeTab === index ? 'active' : ''
            }`}
            onClick={() => handleTabSelect(index)}
          >
            {layout === 'buttonTabs' ? (
              <button
                className="act-btn act-border-gray py-2"
                onClick={() => onTabSelect(index)}
              >
                {tab.title}
              </button>
            ) : layout === 'horizontal' ? (
              <>
                <h2>horizonatl</h2>
              </>
            ) : (
              /* 'normal' layout option */
              <div className="act-card-gradient">
                <CustomCard
                  imageUrl={tab.imageUrl || ''}
                  title={tab.title}
                  description={tab.description || ''}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default CustomTabs
