import React, { useState } from 'react'
import CustomTabs from '../../Common/customTabs'
import MarketContent from '../cardTabsContent/marketContent'
import PotentialContent from '../cardTabsContent/potentialContent'
import CompensationContent from '../cardTabsContent/compensationContent'
import SalaryContent from '../cardTabsContent/salaryContent'
import { useWindowSize } from '../../../Common/Methods'

const CardTabs = ({ dashData }: any) => {
  const [activeTab, setActiveTab] = useState(0)
  const handleTabSelect = (index: number) => {
    setActiveTab(index)
  }
  const { width } = useWindowSize()

  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold

  const tabsData = [
    {
      title: 'Potential Earnings',
      description: 'Potential career earnings refer to ---',
      content: <PotentialContent dashData={dashData} />,
    },
    {
      title: 'Productivity Ratios',
      description: 'Difference between you and the highest paid median',
      content: <SalaryContent dashData={dashData} />,
    },
    {
      title: 'Compensation Structure',
      description: 'Industry group comparison',
      content: <CompensationContent dashData={dashData} />,
    },
    {
      title: 'Market Comparison',
      description: 'Industry group comparison',
      content: <MarketContent dashData={dashData} />,
    },
  ]

  return (
    <>
      <CustomTabs
        tabsData={tabsData}
        onTabSelect={handleTabSelect}
        layout="horizontal"
      />
      <div>
        {isDesktop ? (
          <div style={{ marginBottom: '4rem' }}>
            {tabsData.map((tab, index) => (
              <div
                key={index}
                style={{ display: activeTab === index ? 'block' : 'none' }}
              >
                {tab.content && React.cloneElement(tab.content, { dashData })}
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </>
  )
}

export default CardTabs
