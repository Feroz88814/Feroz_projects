import React from 'react'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import StepComponent from '../Common/StepComponent'
import Image from 'next/image'
import Spider from '../../../public/images/spider-chart.png'

const TopAcheivements = ({ data }: any) => {
  const options =
    data?.onboardingOption[0].onboading_dropdown.map((option: any) => ({
      label: option.items,
    })) || []

  const [selectedOption, setSelectedOption] = React.useState(options[0].label)

  const handleOptionClick = (option: any) => {
    setSelectedOption(option.label)
  }

  return (
    <div className={styles.act_stepsgrid}>
      <div>
        <StepComponent heading={data?.title} />

        <div className={`${styles.act_radiogroup} align-items-md-start flex-wrap flex-row`}>
          {options.map((option: any) => (
            <label
              key={option.label}
              className={`${styles.act_selectionlabel} act-radiolabel ${
                selectedOption === option.label
                  ? 'act-selectionlabel-checked'
                  : ''
              }`}
            >
              <input
                type="radio"
                name="onboardingOption"
                value={option.label}
                checked={selectedOption === option.label}
                onChange={() => handleOptionClick(option)}
              />
              {option.label}
            </label>
          ))}
        </div>
      </div>
      <Image src={Spider} alt='chart' />
    </div>
  )
}

export default TopAcheivements
