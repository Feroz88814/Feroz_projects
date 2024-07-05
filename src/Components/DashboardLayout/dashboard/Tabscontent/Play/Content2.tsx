import React, { useState } from 'react'
import dynamic from 'next/dynamic'
import HeadingComponent from '../../../Common/Title'
import CustomTabs from '../../../Common/customTabs'
import styles from '../../Tabsdasboard/tabsdashboard.module.scss'
const AnimatedGaugeChart = dynamic(
  () => import('../../../../Common/SpeedMeter/AnimatedGaugeChart'),
  { ssr: false },
)
// const BarChart = dynamic(() => import('../../../../Common/BarGraph/BarChart'), {
//   ssr: false,
// })
const tabsData = [{ title: 'Current' }, { title: 'History' }]

const Content2 = ({ chartData }: any) => {
  const [activeTab, setActiveTab] = useState(0)

  const handleTabSelect = (index: number) => {
    setActiveTab(index)
  }
  const chartValue = parseInt(chartData)
  return (
    <div>
      <div className={`${styles['act-flex-inline']} mb-4`}>
        <HeadingComponent title="Size by Employees" subTitle={true} />
        <CustomTabs
          tabsData={tabsData}
          onTabSelect={handleTabSelect}
          layout="buttonTabs"
        />
      </div>
      {/* Tab's content */}
      <div className={`${styles['act-tchart-maincontent']} mx-auto py-md-4`}>
        {activeTab === 0 && (
          <>
            <HeadingComponent
              title="Size of your company by Employees"
              chartTitle={true}
            />
            {chartValue !== undefined && !isNaN(chartValue) ? (
              <AnimatedGaugeChart
                dataSet={chartValue}
                containerId="playguage2"
              />
            ) : (
              <h3
                style={{ padding: '3rem 0' }}
                className="act-textgradient--slide"
              >
                Loading...
              </h3>
            )}
          </>
        )}
        {activeTab === 1 && (
          <div
            className={`${styles['act-tchart-maincontent']} mx-auto py-md-4`}
          >
            <HeadingComponent
              title="Company size by Employees"
              chartTitle={true}
            />
            <div className={styles['act-barchart-wrap']}>
              {chartValue !== undefined && !isNaN(chartValue) ? (
                <AnimatedGaugeChart
                  dataSet={chartValue}
                  containerId="playbar2"
                />
              ) : (
                <h3
                  style={{ padding: '3rem 0' }}
                  className="act-textgradient--slide"
                >
                  Loading...
                </h3>
              )}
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
export default Content2
