import React from 'react'
import dynamic from 'next/dynamic'
interface USAMapChart {}
const UsaProjection = dynamic(() => import('./UsaProjection'), {
  ssr: false,
  loading: () => <h1 className="act-textgradient--slide">Loading...</h1>,
})
const USAMapChart: React.FC<USAMapChart> = ({}) => {
  const chart = [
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

  return (
    <div>
      <div className={`text-center`}>
        <div>
          <UsaProjection chartData={chart} />
        </div>
      </div>
    </div>
  )
}

export default USAMapChart
