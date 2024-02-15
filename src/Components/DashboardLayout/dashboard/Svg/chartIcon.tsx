import React from 'react';

const ChartIcon = ({ color }: any) => {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g id="Iconly/Curved/Light/Chart">
        <g id="Chart">
          <path
            id="Stroke 1"
            d="M7.48286 10.2611V16.9548"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            id="Stroke 2"
            d="M12.0366 7.0575V16.9554"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            id="Stroke 3"
            d="M16.5156 13.7983V16.9552"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            id="Stroke 4"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M2.2998 12.037C2.2998 4.73491 4.73454 2.30017 12.0366 2.30017C19.3388 2.30017 21.7735 4.73491 21.7735 12.037C21.7735 19.3391 19.3388 21.7739 12.0366 21.7739C4.73454 21.7739 2.2998 19.3391 2.2998 12.037Z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </svg>
  );
};

export default ChartIcon;
