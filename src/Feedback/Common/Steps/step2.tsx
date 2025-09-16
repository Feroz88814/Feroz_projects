import React, { useState } from 'react'
import styles from '../../../Onboarding/Common/Onboarding.module.scss'
import classes from '../../../Components/Common/SpeedMeter/chart.module.scss'
import StepComponent from '../../../Onboarding/Common/StepComponent'
import Image from 'next/image'
import Spider from '../../../../public/images/spider-chart.svg'
import center from '../../../../public/images/svg/slider-knob.svg'
import Horizon from '../../../../public/images/svg/Horizontal.svg'
import CustomModal from '../../../Components/Common/modal'
import { useRouter } from 'next/router'
import SuccessModal from '../successModal'

interface AchievementsProps {
  achimentData?: string[]
  data?: any
  userDetails?: any
  userRole?: string
  successorRole?: string
  setIsVideoSmall: (val: boolean) => void
  title: string
  showModal?: boolean
  setShowModal?: (val: boolean) => void
}

const Achievements: React.FC<AchievementsProps> = ({
  achimentData = [],
  data = [],
  userDetails,
  userRole,
  successorRole,
  setIsVideoSmall,
  title,
  showModal,
  setShowModal,
}) => {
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
  const [options, setOptions] = useState<any>()
  const [selectedOptions, setSelectedOptions] = React.useState<string[]>([])
  React.useEffect(() => {
    const options = selectedAchievements?.sub_options.map((option: any) => ({
      value: option.sub_options,
      label: option.sub_options,
    }))
    setOptions(options)
    const initialSelectedOption = achimentData || []
    setSelectedOptions(initialSelectedOption)
  }, [selectedAchievements])
  React.useEffect(() => {
    setIsVideoSmall(true)
  }, [setIsVideoSmall])

  const handleOptionClick = (option: any) => {
    if (selectedOptions.includes(option.label)) {
      setSelectedOptions(selectedOptions.filter((el) => el !== option.label))
    } else if (selectedOptions.length < 3) {
      setSelectedOptions([...selectedOptions, option.label])
    }
  }

  const imageRef = React.useRef<HTMLImageElement>(null)

  const [textPositions, setTextPositions] = React.useState<any[]>([])

  function calculateAngle(x1: number, y1: number, x2: number, y2: number) {
    const angleRadians = Math.atan2(y2 - y1, x2 - x1)

    const angleDegrees = angleRadians * (180 / Math.PI)

    const positiveAngle = (angleDegrees + 360) % 360

    return positiveAngle
  }

  //   React.useEffect(() => {
  //     const qutParam = {
  //       question_id: data?.postID,
  //       answer_type: answerType,
  //       answer: selectedOptions,
  //       key_attribute: data?.keyAttr,
  //       sec_data: '',
  //     }
  //     handleChangeQut(qutParam)
  //     // eslint-disable-next-line react-hooks/exhaustive-deps
  //   }, [selectedOptions])

  React.useEffect(() => {
    if (options) {
      const calculateTextPositions = () => {
        if (imageRef.current) {
          const octagonCenterX = imageRef.current.offsetWidth / 2
          const octagonCenterY = imageRef.current.offsetHeight / 2
          const radius = octagonCenterX

          const angleIncrement = (2 * Math.PI) / options.length

          const positions = options.map((_: any, index: any) => {
            const angle = angleIncrement * (index - 2) - Math.PI / 2
            const x = octagonCenterX + radius * Math.cos(angle)
            const y = octagonCenterY + radius * Math.sin(angle)
            const textAngle = calculateAngle(
              x,
              y,
              octagonCenterX,
              octagonCenterY,
            )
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
    }
  }, [options])

  return (
    <div className={styles.act_stepsgrid}>
      <div>
        <StepComponent heading={title} />

        <div className={`${styles.act_radiogroup} ${styles.option_label} `}>
          {options &&
            options.map((option: any) => (
              <label
                key={option.label}
                className={`${styles.act_selectionlabel} act-radiolabel ${
                  selectedOptions.includes(option.label)
                    ? 'act-selectionlabel-checked'
                    : ''
                }`}
              >
                <input
                  type="checkbox"
                  name="onboardingOption"
                  value={option.label}
                  checked={selectedOptions.includes(option.label)}
                  onChange={() => handleOptionClick(option)}
                />
                {option.label}
              </label>
            ))}
        </div>
      </div>
      <div className={classes.act_chartBox}>
        <div className={classes.act_chartBox__inner}>
          <h2 className={`${classes.act_chartBox__heading}  mb-5 text-center`}>
            Achievements
          </h2>
          <div className={styles.web_chart}>
            <div className="position-relative">
              <Image
                className={styles.web_chart_web}
                ref={imageRef}
                src={Spider}
                alt="chart"
                width={225}
                height={225}
              />
              {textPositions.map((position, index) => (
                <React.Fragment key={index}>
                  {selectedOptions.includes(options[index]?.label) && (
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

              {textPositions.map((position, index) => {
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
      </div>
      {showModal && (
        <CustomModal
          isOpen={showModal}
          closeModal={() => setShowModal?.(false)}
          dynamicClass="act-modal-sm"
          backdrop="static"
          keyboard={false}
          content={
            <SuccessModal
              onCancel={() => setShowModal?.(false)}
              onSend={() => {
                console.log('Send request clicked')
                setShowModal?.(false)
              }}
            />
          }
        />
      )}
    </div>
  )
}

export default Achievements
