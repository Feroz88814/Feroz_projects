import React, { useState } from 'react'
import HeadingComponent from '../Common/Title'
import styles from '../../../Onboarding/Common/Onboarding.module.scss'
import Image from 'next/image'
import Spider from '../../../../public/images/spider-chart.svg'
import center from '../../../../public/images/svg/slider-knob.svg'
import Horizon from '../../../../public/images/svg/Horizontal.svg'
const Achievements = (props: any) => {
  const { achimentData, data, userDetails, userRole, successorRole } = props
  const user = userDetails ? JSON.parse(userDetails) : ''
  const role = user?.user_role
    ? typeof user?.user_role === 'object'
      ? user?.user_role[0]
      : user?.user_role
    : 'Chief Executive Officer (CEO)'
  const checkRole = !userRole
    ? role === 'CEO'
      ? 'Chief Executive Officer (CEO)'
      : role
    : userRole
  const selectedAchievements = data[0]?.onboardingOption
    .find((option: any) => option.acf_fc_layout === 'multilevel_dropdown')
    ?.multilevel_dropdown?.find(
      (obj: any) =>
        obj.main_option ===
        (successorRole && successorRole !== 'CEO' ? successorRole : checkRole),
    )

  const [options, setOptions] = useState<any>([])
  React.useEffect(() => {
    const options = selectedAchievements?.sub_options.map((option: any) => ({
      value: option.sub_options,
      label: option.sub_options,
    }))
    setOptions(options)
  }, [selectedAchievements])

  const imageRef = React.useRef<HTMLImageElement>(null)
  const [textPositions, setTextPositions] = React.useState<any[]>([])
  const initialSelectedOption = achimentData || []

  function calculateAngle(x1: number, y1: number, x2: number, y2: number) {
    const angleRadians = Math.atan2(y2 - y1, x2 - x1)
    const angleDegrees = angleRadians * (180 / Math.PI)
    const positiveAngle = (angleDegrees + 360) % 360
    return positiveAngle
  }

  React.useEffect(() => {
    const calculateTextPositions = () => {
      if (imageRef.current) {
        const octagonCenterX = imageRef.current.offsetWidth / 2
        const octagonCenterY = imageRef.current.offsetHeight / 2
        const radius = octagonCenterX

        const angleIncrement = (2 * Math.PI) / options?.length

        const positions = options?.map((_: any, index: any) => {
          const angle = angleIncrement * (index - 2) - Math.PI / 2
          const x = octagonCenterX + radius * Math.cos(angle)
          const y = octagonCenterY + radius * Math.sin(angle)
          const textAngle = calculateAngle(x, y, octagonCenterX, octagonCenterY)
          return { left: x, top: y, textAngle }
        })

        setTextPositions(positions)
      }
    }
    calculateTextPositions()
    window.addEventListener('resize', calculateTextPositions)

    return () => {
      window.removeEventListener('resize', calculateTextPositions)
    }
  }, [options])

  return (
    <div className="act-border-rec act-border-rec--space">
      <HeadingComponent title="Achievements" subTitle={true} />
      <div className={`${styles.web_chart} mt-5 pt-5`}>
        <div className="position-relative">
          <Image
            className={styles.web_chart_web}
            ref={imageRef}
            src={Spider}
            alt="chart"
            width={350}
            height={350}
          />
          {options &&
            textPositions?.map((position, index) => (
              <React.Fragment key={index}>
                {initialSelectedOption?.includes(options?.[index]?.label) && (
                  <Image
                    style={{ rotate: `${position.textAngle}deg` }}
                    width={110}
                    src={Horizon}
                    alt=""
                    className={styles.web_chart_pointer}
                  />
                )}
              </React.Fragment>
            ))}
          <Image
            src={center}
            alt=""
            className={styles.web_chart_center}
            width={20}
            height={20}
          />

          {options &&
            textPositions?.map((position, index) => {
              let translate
              if (position.textAngle < 90 || position.textAngle > 270)
                translate = '-100% -50%'
              if (position.textAngle === 90) translate = '-50% -100%'
              if (position.textAngle === 270) translate = '-50% '
              if (position.textAngle > 90 && position.textAngle < 270)
                translate = '0 -50%'

              return (
                <p
                  key={index}
                  style={{
                    left: `${position.left}px`,
                    top: `${position.top}px`,
                    translate,
                  }}
                  className={styles.web_chart_option}
                >
                  {options[index]?.label}
                </p>
              )
            })}
        </div>
      </div>
    </div>
  )
}

export default Achievements
