import React, { useState } from 'react'
import dynamic from 'next/dynamic'
import HeadingComponent from '../../../Common/Title'
import CustomTabs from '../../../Common/customTabs'
import styles from '../../Tabsdasboard/tabsdashboard.module.scss'
const AnimatedGaugeChart = dynamic(
  () => import('../../../../Common/SpeedMeter/AnimatedGaugeChart'),
  { ssr: false },
)
const BarChart = dynamic(() => import('../../../../Common/BarGraph/BarChart'), {
  ssr: false,
})

const tabsData = [{ title: 'Current' }, { title: 'History' }]

const Content1 = ({ chartData }: any) => {
  const [activeTab, setActiveTab] = useState(0)

  const handleTabSelect = (index: number) => {
    setActiveTab(index)
  }
  const gaugeChart = parseInt(chartData?.Yours < 1 ? 0 : chartData?.Yours || 0)
  const barChart = chartData
  return (
    <div>
      <div className={`${styles['act-flex-inline']} mb-md-4`}>
        <HeadingComponent title="Revenue Growth" subTitle={true} />
        <CustomTabs
          tabsData={tabsData}
          onTabSelect={handleTabSelect}
          layout="buttonTabs"
        />
      </div>

      {/* Tabs content */}
      <div
        className={`${styles['act-tchart-maincontent']} act-panelcard-highlight mx-auto py-md-4`}
      >
        {activeTab === 0 && (
          <>
            <HeadingComponent title="Revenue Growth" chartTitle={true} />
            <AnimatedGaugeChart
              dataSet={gaugeChart}
              containerId="revenueGrowthperformace"
            />
          </>
        )}
        {activeTab === 1 && (
          <div
            className={`${styles['act-tchart-maincontent']} mx-auto py-md-4`}
          >
            <HeadingComponent title="Company by Revenue" chartTitle={true} />
            <div className={styles['act-barchart-wrap']}>
              <BarChart
                value={barChart}
                min={0}
                max={100}
                containerId="playbar"
              />
            </div>
          </div>
        )}
        <span className="act-chart-tagline">
          Based on data of public companies
        </span>
      </div>
    </div>
  )
}
export default Content1
