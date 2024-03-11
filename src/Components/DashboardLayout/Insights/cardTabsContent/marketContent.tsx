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
    <div className={Insights['act-thumbnail-group']}>
      <div className="act-border-rec">
        <div className="mb-md-5">
          <HeadingComponent
            title="Your estimated cumulative salary at the end of 10 years"
            subTitle={true}
          />
        </div>
        <div className={`${Insights['act-graph-container']} text-center`}>
          <BarChart containerId="chartdiv1" value={40} min={0} max={100} />
          <span className="act-chart-tagline">
            Based on data of public companies
          </span>
        </div>
      </div>

      <div className="act-border-rec">
        <div className="mb-md-5">
          <HeadingComponent title="Industry Group Comparison" subTitle={true} />
        </div>
        <div className={`${Insights['act-graph-container']} text-center`}>
          <BarChart containerId="chartdiv2" value={50} min={0} max={100} />
          <span className="act-chart-tagline">
            Based on data of public companies
          </span>
        </div>
      </div>
    </div>
  )
}
export default MarketContent
