import React from 'react'
import HeadingComponent from '../../Common/Title'
import Insights from '../insigts.module.scss'
import dynamic from 'next/dynamic'
const BarChart = dynamic(() => import('../../../Common/BarGraph/BarChart'), {
  ssr: false,
})

const MarketContent = ({ dashData }: any) => {
  console.log(dashData, 'Market Comp')
  return (
    <div className={`${Insights['act-thumbnail-group']} row`}>
      <div className="act-border-rec">
        <div className={`${Insights['act-market-title']} mb-md-3`}>
          <HeadingComponent title="Your Annual Base Salary" subTitle={true} />
        </div>
        <div className={`${Insights['act-graph-container']} text-center`}>
          <p className="fs-18 fw-semibold">Annual Base Salary</p>
          <BarChart
            containerId="chartdiv1"
            value={40}
            min={10}
            max={100}
            units={'%'}
          />
          <span className="act-chart-tagline">
            Based on data of public companies
          </span>
        </div>
      </div>

      <div className="act-border-rec">
        <div className={`${Insights['act-market-title']} mb-md-3`}>
          <HeadingComponent
            title="Your target annual cash bonus as % of salary?"
            subTitle={true}
          />
        </div>
        <div className={`${Insights['act-graph-container']} text-center`}>
          <p className="fs-18 fw-semibold">Target Bonus %</p>
          <BarChart
            containerId="chartdiv2"
            value={50}
            min={10}
            max={100}
            units={'%'}
          />
          <span className="act-chart-tagline">
            Based on data of public companies
          </span>
        </div>
      </div>
      <div className="act-border-rec">
        <div className={`${Insights['act-market-title']} mb-md-3`}>
          <HeadingComponent
            title="Annual Value of Stock Grant"
            subTitle={true}
          />
        </div>
        <div className={`${Insights['act-graph-container']} text-center`}>
          <p className="fs-18 fw-semibold"></p>
          <BarChart
            containerId="chartdiv3"
            value={50}
            min={10}
            max={100}
            units={'%'}
          />
          <span className="act-chart-tagline">
            Based on data of public companies
          </span>
        </div>
      </div>
    </div>
  )
}
export default MarketContent
