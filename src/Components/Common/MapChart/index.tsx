import React from 'react'
import dynamic from 'next/dynamic'

const UsaProjection = dynamic(() => import('./UsaProjection'), {
  ssr: false,
  loading: () => <h1 className="act-textgradient--slide my-5">Loading...</h1>,
})
const chartData = [
  {
    id: 'US-WY',
    value: 23,
    fill: '#5C5CFF',
  },
  {
    id: 'US-AK',
    value: 10,
    fill: '#5C5CFF',
  },
  {
    id: 'US-AL',
    value: 20,
    fill: '#5C5CFF',
  },
  {
    id: 'US-LA',
    value: 50,
    fill: '#5C5CFF',
  },
]
const USAMapChart = ({ className, chart = chartData }: any) => {
  return <UsaProjection chartData={chart} className={className} />
}

export default USAMapChart
