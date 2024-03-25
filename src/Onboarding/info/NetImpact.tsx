import React from 'react'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import ComingSoon from '../../../public/images/coming-soon.png'
import Image from 'next/image'
import StepComponent from '../Common/StepComponent'

const NetImpact = ({ data, handleChangeQut, answerType, alldata }: any) => {
  const options =
    data?.onboardingOption[0].onboading_dropdown.map((option: any) => ({
      label: option.items,
    })) || []

  const defaultValue = alldata && (alldata[data?.postID]?.answer as number)
  const selectedValue = options.filter((itm: any) => itm.label === defaultValue)

  const [selectedOption, setSelectedOption] = React.useState<any>()

  const handleOptionClick = (option: any) => {
    setSelectedOption(option.label)
  }
  React.useEffect(() => {
    const qutParam = {
      question_id: data?.postID,
      answer_type: answerType,
      answer: selectedOption,
      key_attribute: data?.keyAttr,
      sec_data: selectedOption,
    }
    handleChangeQut && handleChangeQut(qutParam)
  }, [selectedOption, data])

  React.useEffect(() => {
    if (selectedValue) {
      setSelectedOption(selectedValue[0]?.label)
    }
  }, [])

  return (
    <div className={styles.act_stepsgrid}>
      <div>
        <StepComponent heading={data?.title} />

        <div
          className={`${styles.act_radiogroup} align-items-md-start flex-row flex-md-column`}
        >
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
      <div className={'act-panelcard-highlight'}>
        <Image src={ComingSoon} alt="chart" className={styles.act_chartBox} />
      </div>
    </div>
  )
}

export default NetImpact
