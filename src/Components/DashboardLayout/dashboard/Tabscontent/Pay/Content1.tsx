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

const Content1 = ({ chartData }: any) => {
  const [activeTab, setActiveTab] = useState(0)

  const handleTabSelect = (index: number) => {
    setActiveTab(index)
  }
  const tabsData = [
    {
      title: 'Current',
      content: '',
    },
    {
      title: 'History',
      content: '',
    },
  ]

  return (
    <div>
      <div className={`${styles['act-flex-inline']} mb-md-4`}>
        <HeadingComponent title="MA Index" subTitle={true} />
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
            <HeadingComponent title="Market Attractiveness" chartTitle={true} />
            {/* <AnimatedGaugeChart
              dataSet={chartData === 0 ? 0.5 : chartData}
              min={0.5}
              max={1.5}
              containerId="sizeRevenue1"
            /> */}
            {chartData !== undefined && !isNaN(chartData) ? (
              <AnimatedGaugeChart
                dataSet={chartData}
                min={chartData === 0 ? 0 : 0.5}
                max={1.5}
                containerId="sizeRevenue1"
                errorLabel={true}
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
            <HeadingComponent title="Market Attractiveness" chartTitle={true} />
            <div className={styles['act-barchart-wrap']}>
              {/* <BarChart value={30} min={0} max={100} containerId="playbar" /> */}
              {chartData !== undefined && !isNaN(chartData) ? (
                <AnimatedGaugeChart
                  dataSet={chartData === 0 ? 0.5 : chartData}
                  min={0.5}
                  max={1.5}
                  containerId="playbarsss"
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

export default Content1
