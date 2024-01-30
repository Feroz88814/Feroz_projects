import React from 'react'
import dynamic from 'next/dynamic'
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false })
import styles from './guage.module.scss'
function SpeedometerGuage() {
  const options: any = {
    plotOptions: {
      radialBar: {
        startAngle: -90,
        endAngle: 90,
        track: {
          show: true,
          background: '#e4e4e5',
          strokeWidth: '80%',
          dropShadow: {
            enabled: true,
            top: 0,
            right: 2,
            bottom: 4,
            left: 0,
            color: '#999',
            opacity: 1,
            blur: 3,
          },
          stroke: {
            lineCap: 'round',
            colors: ['#ff5377'],
          },
        },

        dataLabels: {
          name: {
            show: false,
            fontSize: '12px',
            fontWeight: '400',
            color: '#636E72',
          },
          value: {
            show: false,
          },
        },
        hollow: {
          size: '60%',
        },
      },
    },
    fill: {
      type: 'gradient',
      gradient: {
        shade: 'dark',
        type: 'horizontal',
        shadeIntensity: 0.5,
        gradientToColors: ['#000'],
        // gradientToColors: ["#2C95FF", "#1F52B3", "#112C62"],
        inverseColors: true,
        opacityFrom: 1,
        opacityTo: 1,
        stops: [0, 100],
      },
    },
    stroke: {
      lineCap: 'round',
    },
  }

  const series = [50]
  const pointerPosition = (series[0] / 100) * 180

  return (
    <div className={styles['speedo-guage']}>
      <div className={styles.chart}>
        {typeof window !== undefined && (
          <Chart
            options={options}
            series={series}
            type="radialBar"
            width="400"
          />
        )}
      <div className={styles.meterfixed}>
        <svg
          className={styles.pointer}
          transform={`rotate(${pointerPosition}, 50, 50)`}
          xmlns="http://www.w3.org/2000/svg"
          xmlnsXlink="http://www.w3.org/1999/xlink"
          version="1.1"
          width="10"
          height="10"
          viewBox="0 0 1000 1000"
          xmlSpace="preserve"
        >
          {/* <desc>Created with Fabric.js 3.5.0</desc>
          <defs></defs>
          <rect
            x="0"
            y="0"
            width="100%"
            height="100%"
            fill="rgba(255,255,255,0)"
          /> */}
          <g
            transform="matrix(5.5925 -5.0177 5.0177 5.5925 457.2896 113.9475)"
            id="107504"
          >
            <g vectorEffect="non-scaling-stroke">
              <g transform="matrix(0 -1 1 0 45.594 43.4844)" id="Ellipse_3823">
                <circle
                  style={{
                    stroke: 'none',
                    strokeWidth: 1,
                    strokeDasharray: 'none',
                    strokeLinecap: 'butt',
                    strokeDashoffset: 0,
                    strokeLinejoin: 'miter',
                    strokeMiterlimit: 4,
                    // isCustomFont: 'none',
                    // fontFileUrl: 'none',
                    fill: 'rgb(217,217,217)',
                    fillRule: 'nonzero',
                    opacity: 1,
                  }}
                  cx="0"
                  cy="0"
                  r="8"
                />
              </g>
              <g
                transform="matrix(0 -1 1 0 4.5822 6.8118)"
                id="Rectangle_34625205"
              >
                <path
                  style={{
                    stroke: 'none',
                    strokeWidth: 1,
                    strokeDasharray: 'none',
                    strokeLinecap: 'butt',
                    strokeDashoffset: 0,
                    strokeLinejoin: 'miter',
                    strokeMiterlimit: 4,
                    // isCustomFont: 'none',
                    // fontFileUrl: 'none',
                    fill: 'rgb(255,91,90)',
                    fillRule: 'nonzero',
                    opacity: 1,
                  }}
                  transform="translate(-45.1881, -59.0822)"
                  d="M 87.463 12.3724 L 13.06 103.687 C 10.9858 106.232 7.19822 106.511 4.77388 104.296 C 2.37641 102.106 2.28302 98.3608 4.56834 96.0538 L 87.463 12.3724 Z"
                  strokeLinecap="round"
                />
              </g>
              <g transform="matrix(0 -1 1 0 45.0938 42.9844)" id="Ellipse_3824">
                <circle
                  style={{
                    stroke: 'none',
                    strokeWidth: 1,
                    strokeDasharray: 'none',
                    strokeLinecap: 'butt',
                    strokeDashoffset: 0,
                    strokeLinejoin: 'miter',
                    strokeMiterlimit: 4,
                    // isCustomFont: 'none',
                    // fontFileUrl: 'none',
                    fill: 'rgb(217,217,217)',
                    fillRule: 'nonzero',
                    opacity: 1,
                  }}
                  cx="0"
                  cy="0"
                  r="2.5"
                />
              </g>
            </g>
          </g>
        </svg>
      </div>
      </div>
      {/* <Image style={{rotate:`${pointerPosition}deg`}} className={styles.pointer} src={pointer} alt="" /> */}
    </div>
  )
}

export default SpeedometerGuage
