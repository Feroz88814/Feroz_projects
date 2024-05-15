import React from 'react'
import StepComponent from '../Common/StepComponent'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import {
  currConvPointValues,
  //currencyConverter,
} from '../../Components/Common/Methods'

const CapturedValues = ({ setIsVideoSmall, alldata }: any) => {
  React.useEffect(() => {
    setIsVideoSmall(true)
  }, [setIsVideoSmall])

  const data: any = alldata
  const getValues: any = []
  // eslint-disable-next-line no-unused-vars
  let total: number = 0
  const getArrayValues = [
    'annualbasesalary',
    'targetBonus',
    'annualvalueofstock',
    'valueofstockoptions',
  ]
  for (const key in data) {
    if (
      data.hasOwnProperty(key) &&
      getArrayValues.includes(data[key].answer_type)
    ) {
      getValues[data[key].answer_type] = data[key].answer
      if (data[key].answer !== 'targetBonus') {
        total = (total + data[key].answer) as number
      }
    }
  }

  const check =
    (getValues?.annualbasesalary ? getValues?.annualbasesalary : 0) +
    (getValues?.annualvalueofstock ? getValues?.annualvalueofstock : 0) +
    (getValues?.targetBonus ? getValues?.targetBonus : 0) +
    (getValues?.valueofstockoptions ? getValues?.valueofstockoptions : 0)

  const heading = `We take it that your approx annual salary is <span class="act-textgradient--slide">${
    getValues && '$' + currConvPointValues(check)
  }</span>`

  return (
    <div className={styles['act-final-numbers']}>
      <StepComponent heading={heading} />
      <div className={`${styles['value-container']} px-3 px-md-0`}>
        <div className="row gap-3 gap-md-3 mb-3 mb-md-0">
          <div className={`${styles.submit_value} col-sm-6 m-md-2`}>
            <div className={styles['act-numbers-card']}>
              <h4>Annual Base Salary</h4>
              <h3>
                {' '}
                {getValues?.annualbasesalary
                  ? '$' + currConvPointValues(getValues?.annualbasesalary)
                  : '--'}
              </h3>
            </div>
          </div>
          <div className={`${styles.submit_value} col-sm-6 m-md-2`}>
            <div>
              <h4>
                Annual <br className="d-none d-md-block" /> Bonus
              </h4>
              <h3>
                {' '}
                {getValues?.targetBonus
                  ? '$' + currConvPointValues(getValues?.targetBonus)
                  : '--'}
              </h3>
            </div>
          </div>
        </div>
        <div className="row gap-3 gap-md-3 gap-md-0">
          <div className={`${styles.submit_value} col-sm-6 m-md-2`}>
            <div className={styles['act-numbers-card']}>
              <h4>Annual Stock Grant</h4>
              <h3>
                {' '}
                {getValues?.annualvalueofstock
                  ? '$' + currConvPointValues(getValues?.annualvalueofstock)
                  : '--'}
              </h3>
            </div>
          </div>
          <div className={`${styles.submit_value} col-sm-6 m-md-2`}>
            <div className={styles['act-numbers-card']}>
              <h4>Value of stock options</h4>
              <h3>
                {' '}
                {getValues?.valueofstockoptions
                  ? '$' + currConvPointValues(getValues?.valueofstockoptions)
                  : '--'}
              </h3>
            </div>
          </div>
        </div>
        {/* {Array.from({ length: 4 }, (_, index) => (
          <div className={styles.submit_value} key={index}>
            <div>
              <h4>Annual Base Salary</h4>
              <h3>$600k</h3>
            </div>
          </div>
        ))} */}
      </div>
    </div>
  )
}

export default CapturedValues
