import React, { useEffect, useRef } from 'react'
import styles from './fullPie.module.scss'
import { useWindowSize } from '../../../Common/Methods'

interface GradientColor {
  colorPair: [string, string]
}

interface CompanyData {
  experience: number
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

  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const scaleFactor = window.devicePixelRatio

    canvas.width = isDesktop
      ? radius * 3 * scaleFactor
      : radius * 6 * scaleFactor
    canvas.height = isDesktop
      ? radius * 3 * scaleFactor
      : radius * 6 * scaleFactor

    ctx.scale(scaleFactor, scaleFactor)

    const PI = Math.PI
    const PI2 = PI * 2
    const totalExperience = companiesData.reduce(
      (total, exp) => total + Number(exp.experience),
      0,
    )
    const cleanCompaniesData = companiesData.map(
      (exp) => (Number(exp.experience) / totalExperience) * 100,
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
      const gradient = ctx.createLinearGradient(
        0,
        0,
        radius * scaleFactor,
        radius * scaleFactor,
      )
      gradient.addColorStop(0, gradientColors[i].colorPair[0])
      gradient.addColorStop(1, gradientColors[i].colorPair[1])
      ctx.strokeStyle = gradient
      ctx.stroke()

      accum += cleanCompaniesData[i]
    }
  }, [
    companiesData,
    gradientColors,
    cx,
    cy,
    radius,
    arcWidth,
    isDesktop,
    width,
  ]) // Include width as a dependency

  return (
    <div className="text-center position-relative">
      <canvas
        ref={canvasRef}
        style={{
          width: isDesktop ? radius * 7 : radius * 5.5,
          height: isDesktop ? radius * 7 : radius * 5.5,
        }}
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
