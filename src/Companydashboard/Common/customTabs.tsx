/* eslint-disable no-unused-vars */
// components/CustomTabs.tsx
import React, { useState } from 'react'
import CustomCard from '../../Companydashboard/Common/Cards'
// import styles from '../dashboard/Tabsdasboard/tabsdashboard.module.scss'
import styles from '../../Companydashboard/dashboard/Csuit/CFO/Tabsdasboard/tabsdashboard.module.scss'

interface TabData {
  user_name?: any
  user_role?: string
  user_profile?: any
  name_of_the_company?: string
  shortlisted_id?: any
}

interface CustomTabsProps {
  tabsData?: TabData[]
  onTabSelect: (shortlisted_id?: any) => void
  layout?: 'buttonTabs' | 'cardsVertical' | 'normal'
}

const CustomTabs: React.FC<CustomTabsProps> = ({
  tabsData,
  onTabSelect,
  layout = 'vertical',
}) => {
  const [activeTab, setActiveTab] = useState(0)

  const handleTabSelect = (shortlisted_id: any) => {
    setActiveTab(shortlisted_id)
    onTabSelect(shortlisted_id)
  }

  return (
    <div className="custom-tabs col-md-4">
      <div
        className={`${layout === 'buttonTabs'
          ? styles['act-buttonTabs-container']
          : styles['act-cardtab-list']
          }`}
      >
        {tabsData && tabsData.map((tab) => (
          <div
            key={`customCard_${tab?.shortlisted_id}`}
            className={`act-cardtab-container ${activeTab === tab?.shortlisted_id ? 'active' : ''
              }`}
            onClick={() => handleTabSelect(tab?.shortlisted_id)}
          >
            {layout === 'buttonTabs' ? (
              <button
                className="act-btn act-border-gray py-2"
                onClick={() => onTabSelect(tab.shortlisted_id)}
              >
                {tab.user_name}
              </button>
            ) : layout === 'horizontal' ? (
              <>
                <h2>horizonatl</h2>
              </>
            ) : (
              /* 'normal' layout option */
              <div className="act-card-gradient">
                <CustomCard
                  imageUrl={tab.user_profile || ''}
                  title={tab.user_name}
                  description={`${tab.user_role} at ${tab.name_of_the_company}` || ''}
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
