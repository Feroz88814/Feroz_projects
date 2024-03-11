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
  const chartValue = parseInt(chartData?.[0]?.sec_data || 0)

  return (
    <div>
      <div className={`${styles['act-flex-inline']} mb-md-4`}>
        <HeadingComponent title="Time in role" subTitle={true} />
        <CustomTabs
          tabsData={tabsData}
          onTabSelect={handleTabSelect}
          layout="buttonTabs"
        />
      </div>
      {/* Tabs content  */}
      <div className={`${styles['act-tchart-maincontent']} mx-auto py-md-4`}>
        {activeTab === 0 && (
          <>
            <HeadingComponent
              title="Your tenure compared to your peers"
              chartTitle={true}
            />
            <AnimatedGaugeChart dataSet={chartValue} containerId="playguage3" />
          </>
        )}
        {activeTab === 1 && (
          <div
            className={`${styles['act-tchart-maincontent']} mx-auto py-md-4`}
          >
            <HeadingComponent title="Tenure in role" chartTitle={true} />
            <div className={styles['act-barchart-wrap']}>
              <BarChart value={20} min={0} max={50} containerId="playbar3" />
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
