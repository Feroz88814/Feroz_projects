import React, { useState } from 'react'
import CustomTabs from '../../Common/customTabs'
import MarketContent from '../cardTabsContent/marketContent'
import PotentialContent from '../cardTabsContent/potentialContent'
import CompensationContent from '../cardTabsContent/compensationContent'
import SalaryContent from '../cardTabsContent/salaryContent'

const tabsData = [
  {
    title: 'Potential Earnings',
    description: 'Potential career earnings refer to ---',
  },
  {
    title: 'Salary Ratios',
    description: 'Difference between you and the highest paid median',
  },
  {
    title: 'Compensation Structure',
    description: 'Industry group comparison',
  },
  {
    title: 'Market Comparison',
    description: 'Industry group comparison',
  },
]

const CardTabs = ({ dashData }: any) => {
  const [activeTab, setActiveTab] = useState(0)
  const handleTabSelect = (index: number) => {
    setActiveTab(index)
  }
  return (
    <>
      <CustomTabs
        tabsData={tabsData}
        onTabSelect={handleTabSelect}
        layout="horizontal"
      />
      <div>
        {activeTab === 0 && (
          <>
            <PotentialContent dashData={dashData} />
          </>
        )}
        {activeTab === 1 && (
          <div>
            <SalaryContent dashData={dashData} />
          </div>
        )}
        {activeTab === 2 && (
          <div>
            <CompensationContent dashData={dashData} />
          </div>
        )}
        {activeTab === 3 && (
          <div>
            <MarketContent dashData={dashData} />
          </div>
        )}
      </div>
    </>
  )
}

export default CardTabs
