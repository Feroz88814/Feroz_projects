import React, { useEffect, useRef, useState } from 'react'
import styles from './fullPie.module.scss'
import { useWindowSize } from '../../../Common/Methods'

interface GradientColor {
  colorPair: [string, string]
}

interface CompanyData {
  total_experience: number
  overall_experience: number
}

interface DmbChartProps {
  companiesData: CompanyData[]
  gradientColors: GradientColor[]
  cx?: number
  cy?: number
  radius?: number
  arcWidth?: number
}

const DmbChart: React.FC<DmbChartProps> = ({
  companiesData,
  gradientColors,
  cx = 75,
  cy = 75,
  radius = 50,
  arcWidth = 20,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { width } = useWindowSize()
  const [canvasSize, setCanvasSize] = useState({ width: radius * 6, height: radius * 6 });

  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    //const scaleFactor = window.devicePixelRatio
    const scaleFactor = 2
    const width = canvas.clientWidth * scaleFactor
    const height = canvas.clientHeight * scaleFactor
    canvas.width = width
    canvas.height = height

    const radius = 29 * scaleFactor

    ctx.scale(scaleFactor, scaleFactor)
    ctx.imageSmoothingEnabled = true

    const PI = Math.PI
    const PI2 = PI * 2
    const totalExperience = companiesData.reduce(
      (total, exp) =>
        total +
        Number(
          exp.total_experience ? exp.total_experience : exp.overall_experience,
        ),
      0,
    )
    const cleanCompaniesData = companiesData.map(
      (exp) =>
        (Number(
          exp.total_experience ? exp.total_experience : exp.overall_experience,
        ) /
          totalExperience) *
        100,
    )

    let accum = 0

    ctx.lineWidth = arcWidth * scaleFactor
    ctx.lineCap = 'round'

    for (let i = 0; i < cleanCompaniesData.length; i++) {
      const startAngle = (accum / 100) * PI2 - PI / 2
      const endAngle = ((accum + cleanCompaniesData[i]) / 100) * PI2 - PI / 2

      ctx.beginPath()
      ctx.arc(
        cx * scaleFactor,
        cy * scaleFactor,
        radius * scaleFactor,
        startAngle,
        endAngle,
      )
      const gradient = ctx.createLinearGradient(0, 0, radius, radius)
      gradient.addColorStop(0, gradientColors[i].colorPair[0])
      gradient.addColorStop(1, gradientColors[i].colorPair[1])
      ctx.strokeStyle = gradient
      ctx.stroke()

      accum += cleanCompaniesData[i]
    }
  }, [companiesData, gradientColors, cx, cy, radius, arcWidth, isDesktop]) // Include width as a dependency

  

  // useEffect(() => {
  //   const handleResize = () => {
  //     const screenWidth = window.innerWidth;

  //     if (screenWidth <= 392) {
  //       setCanvasSize({ width: 240, height: 240 });
  //     } else if (screenWidth <= 767) {
  //       setCanvasSize({ width: 300, height: 300 });
  //     } else {
  //       setCanvasSize({ width: radius * 6, height: radius * 6 });
  //     }
  //   };

  //   window.addEventListener('resize', handleResize);
  //   handleResize(); // Set initial size

  //   return () => {
  //     window.removeEventListener('resize', handleResize);
  //   };
  // }, [radius]);

  return (
    <div className="text-center position-relative">
      <canvas
        ref={canvasRef}
        style={{
          // width: isDesktopLarge ? radius * 7 : radius * 5.5,
          // height: isDesktopLarge ? radius * 7 : radius * 5.5,

          width: isDesktop ? radius * 6 : radius * 6,
          height: isDesktop ? radius * 6 : radius * 6,
        }}
        // style={{
        //   width: canvasSize.width,
        //   height: canvasSize.height,
        // }}
      />
      <div className={styles['act-circles-group']}>
        <div
          className={`${styles['act-circle']} ${styles['act-circle-lg']} act-flexVr`}
        >
          {/* Circle */}
          <div
            className={`${styles['act-circle']} ${styles['act-plain-circle']}`}
          ></div>
          {/* Dotted circle */}
          <div className={styles['act-dotted-circle']}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="141"
              height="140"
              viewBox="0 0 141 140"
              fill="none"
            >
              <circle
                cx="70.5"
                cy="70"
                r="69.5"
                transform="rotate(-90 70.5 70)"
                stroke="#112C61"
                stroke-dasharray="5 13"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DmbChart
