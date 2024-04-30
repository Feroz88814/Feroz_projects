import React from 'react'
import dynamic from 'next/dynamic'

const UsaProjection = dynamic(() => import('./UsaProjection'), {
  ssr: false,
  loading: () => <h1 className="act-textgradient--slide my-5">Loading...</h1>,
})

const USAMapChart = ({ className, chart }: any) => {
  return <UsaProjection chartData={chart} className={className} />
}

export default USAMapChart
