import React from 'react'

const CleanPercentage = (percentage: number) => {
  const tooLow = !Number.isFinite(+percentage) || percentage < 0
  const tooHigh = percentage > 100
  return tooLow ? 0 : tooHigh ? 100 : +percentage
}

const Circle = ({ gradientId, pct }: any) => {
  const r = 70
  const circ = 2 * Math.PI * r
  const strokePct = ((100 - pct) * circ) / 100

  return (
    <circle
      r={r}
      cx={100}
      cy={100}
      fill="transparent"
      // stroke={pct ? colour : "none"}
      stroke={`url(#${gradientId})`}
      strokeWidth={'2rem'}
      strokeDasharray={circ}
      strokeDashoffset={pct ? strokePct : 0}
      strokeLinecap="round"
    ></circle>
  )
}

const Pie = ({ percentages, gradientColors }: any) => {
  const defaultPercentage = 100 // Default percentage for the default circle

  const cleanPercentages = [defaultPercentage, ...percentages].map(
    (percentage: number) => CleanPercentage(percentage),
  )

  return (
    <svg width={300} height={300}>
      <defs>
        {gradientColors.map((colorPair: string[], index: number) => (
          <linearGradient key={index} id={`gradient${index}`}>
            <stop offset="0%" stopColor={colorPair[0]} />
            <stop offset="100%" stopColor={colorPair[1]} />
          </linearGradient>
        ))}
         <filter id="innerShadow" x="-50%" y="-50%" width="200%" height="200%">
          <feComponentTransfer in="SourceAlpha">
            <feFuncA type="table" tableValues="1 0" />
          </feComponentTransfer>
          <feGaussianBlur stdDeviation="10" />
          <feOffset dx="0" dy="4" result="offsetblur" />
          <feFlood floodColor="#ffffff" result="color"/>
          <feComposite in2="offsetblur" operator="in" />
          <feMerge>
            <feMergeNode in="color" />
            <feMergeNode />
          </feMerge>
        </filter>
      </defs>
      

      <g transform={`rotate(-90 ${'100 100'})`}>
        {cleanPercentages.map((pct: number, index: number) => (
          <Circle key={index} gradientId={`gradient${index}`} pct={pct} />
        ))}
      </g>
    </svg>
  )
}

export default Pie
