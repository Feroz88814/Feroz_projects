import React from 'react';

const CleanPercentage = (percentage: number) => {
  const tooLow = !Number.isFinite(+percentage) || percentage < 0;
  const tooHigh = percentage > 100;
  return tooLow ? 0 : tooHigh ? 100 : +percentage;
};

const Circle = ({ gradientId, percentage }: any) => {
  const r = 80;
  const circ = 2 * Math.PI * r;
  const strokePct = ((100 - percentage) * circ) / 100;

  return (
    <circle
      r={r}
      cx={100}
      cy={100}
      fill="transparent"
      stroke={`url(#${gradientId})`}
      strokeWidth={'2rem'}
      strokeDasharray={circ}
      strokeDashoffset={percentage ? strokePct : 0}
      strokeLinecap="round"
    ></circle>
  );
};

const Pie = ({ companiesData, gradientColors }: any) => {
  const totalExperience = companiesData.reduce((total: any, exp: any) => total + exp.experience, 0);
  const cleanCompaniesData = companiesData.map((exp: any) => (exp.experience / totalExperience) * 100);

  return (
    <div className='text-center'>
      {/* <div>Total Experience: {experience} Yrs</div> */}
      <svg width={300} height={250}>
        <defs>
          {gradientColors.map((colorPair: string[], index: number) => (
            <linearGradient key={index} id={`gradient${index}`}>
              <stop offset="0%" stopColor={colorPair[0]} />
              <stop offset="100%" stopColor={colorPair[1]} />
            </linearGradient>
          ))}
        </defs>
        <g transform={`rotate(-170 ${'100 100'})`}>
          {cleanCompaniesData.map((percentage: number, index: number) => (
            <Circle key={index} gradientId={`gradient${index}`} percentage={CleanPercentage(percentage)} />
          ))}
        </g>
      </svg>
    </div>
  );
};

export default Pie;
