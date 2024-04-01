import React from 'react'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import StepComponent from '../Common/StepComponent'
import ComingSoon from '../../../public/images/coming-soon.png'
import Image from 'next/image'

const ComingSoonWithInput = ({
  data,
  inputFields,
  setInputFields,
  answerType,
  handleChangeQut,
  setPercentShare,
  percentShare,
}: any) => {
  const handleInputChange = (index: any, key: string, value: string) => {
    const numericValue = value.replace(/[^0-9]/g, '')
    setInputFields((prevValues: any[]) => {
      return prevValues.map((item: any, i: any) => {
        if (i === index) {
          return { ...item, [key]: numericValue }
        }
        return item
      })
    })
  }

  React.useEffect(() => {
    setPercentShare(inputFields)
    const qutParam = {
      question_id: data?.postID,
      answer_type: answerType,
      answer: percentShare,
      key_attribute: data?.keyAttr,
      sec_data: null,
    }
    handleChangeQut && handleChangeQut(qutParam)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputFields, data])

  return (
    <div className={`${styles.act_stepsgrid} `}>
      <div>
        <StepComponent heading={data?.title} description={data?.subContent} />
        <div className={styles['input-cont']}>
          {percentShare?.map((item: any, index: number) =>
            Object.keys(item).map((key) => (
              <div key={index}>
                <div className={styles['percent-grid']}>
                  <label htmlFor={'label' + index}>
                    {key.replace(/_/g, ' ')}:
                  </label>
                  {/* <span>${'--'}</span> */}
                </div>
                <div className={`${styles['percent-grid']} ${styles.input}`}>
                  <input
                    type="text"
                    key={key}
                    value={item[key] === '-' ? '' : item[key]}
                    id={'label' + index}
                    placeholder="--"
                    onChange={(e) =>
                      handleInputChange(index, key, e.target.value)
                    }
                  />
                  <span>%</span>
                </div>
              </div>
            )),
          )}
        </div>
      </div>
      <div className={'act-panelcard-highlight'}>
        <Image src={ComingSoon} alt="chart" className={styles.act_chartBox} />
      </div>
    </div>
  )
}

export default ComingSoonWithInput
