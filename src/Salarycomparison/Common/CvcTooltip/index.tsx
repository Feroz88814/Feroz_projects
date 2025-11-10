import React, { useState } from 'react'
import warningIcon from '../../../../public/images/SalaryComparison/Danger_Circle.png'
import Image from 'next/image'
import styles from '../../../Salarycomparison/Common/CvcTooltip/cvc.module.scss'

const CvcTooltip = () => {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <div className={styles.tooltipContainer}>
      <div
        className={styles.tooltipIcon}
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        onFocus={() => setIsVisible(true)}
        onBlur={() => setIsVisible(false)}
      >
        <Image src={warningIcon} alt="CVC info" width={20} height={20} />
      </div>

      {isVisible && (
        <div className={styles.tooltipContent}>
          <div className={styles.tooltipBody}>
            <p
              dangerouslySetInnerHTML={{
                __html: `The security code is a three-digit number on the back of most credit and debit cards. 
    On some cards, it's a four-digit number on the front. It's also known as a card 
    verification value (CVV) or card verification code (CVC).`,
              }}
            />
          </div>
          <div className={styles.tooltipArrow}></div>
        </div>
      )}
    </div>
  )
}

export default CvcTooltip
