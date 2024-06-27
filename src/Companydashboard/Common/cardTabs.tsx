import React, { useState, useEffect } from 'react'
import CustomCard from '../../Companydashboard/Common/Cards'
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
  onTabSelect: any
  layout?: 'buttonTabs' | 'cardsVertical' | 'normal'
}

const CardTabs: React.FC<CustomTabsProps> = ({
  tabsData,
  onTabSelect,
  layout = 'vertical',
}) => {
  const [activeTab, setActiveTab] = useState<any>(null)

  useEffect(() => {
    if (tabsData && tabsData.length > 0) {
      setActiveTab(tabsData[0]?.shortlisted_id)
    }
  }, [tabsData])

  const handleTabSelect = (shortlisted_id: any) => {
    setActiveTab(shortlisted_id)
    onTabSelect(shortlisted_id)
  }

  return (
    <div className="custom-tabs col-md-4">
      <div
        className={`${styles['act-cardtab-list']
          } overflow-auto`}
      >
        {tabsData &&
          tabsData.map((tab) => (
            <div
              key={`customCard_${tab?.shortlisted_id}`}
              className={`act-cardtab-container ${activeTab === tab?.shortlisted_id ? 'active' : ''
                }`}
              onClick={() => handleTabSelect(tab?.shortlisted_id)}
            >
              {layout === 'buttonTabs' ? (
                <div
                  className={`act-card-gradient ${activeTab === tab?.shortlisted_id ? 'active' : ''
                    }`}
                  onClick={() => onTabSelect(tab?.shortlisted_id)}
                >
                  <CustomCard
                    imageUrl={tab.user_profile || ''}
                    title={tab.user_name}
                    description={
                      `${tab.user_role} at ${tab.name_of_the_company}` || ''
                    }
                  />
                </div>
              ) : layout === 'horizontal' ? (
                <>
                  <h2>horizontal</h2>
                  <p>{tab.shortlisted_id}</p> {/* Using shortlisted_id here */}
                </>
              ) : (
                /* 'normal' layout option */
                <div
                  className={`act-card-gradient ${activeTab === tab?.shortlisted_id ? 'active' : ''
                    }`}
                >
                  <CustomCard
                    imageUrl={tab.user_profile || ''}
                    title={tab.user_name}
                    description={
                      `${tab.user_role} at ${tab.name_of_the_company}` || ''
                    }
                  />

                </div>
              )}
            </div>
          ))}
      </div>
    </div>
  )
}

export default CardTabs
