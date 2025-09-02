import React from "react";
import styles from "../../registration/rightContent/right.module.scss";
import salary from '../../../../public/images/svg/registration/salary.svg'
import cash from '../../../../public/images/svg/registration/salary-mail.svg'
import Market from '../../../../public/images/svg/registration/descrease.svg'
import Comps from '../../../../public/images/svg/registration/market-vision.svg'
import Image from "next/image";
const RightContent: React.FC = () => {
  return (
    <div className="act-panelcard-highlight">
      <div className={styles.act_chartBox}>
        <div className={styles.act_chartBox__inner}>
          <span className={styles.compareHeading}>
            After secure registration, you can privately compare your
          </span>

          <div className={styles.compareGrid}>
            <div className={styles.compareCard}>
              <Image src={salary}  alt="Base Salary" />
              <span>Annual Base salary</span>
            </div>
            <div className={styles.compareCard}>
              <Image src={cash} alt="Cash Bonus" />
              <span>Annual Cash Bonus</span>
            </div>
            <div className={styles.compareCard}>
              <Image src={Market} alt="Stock Grant" />
              <span>Annual Value of Stock Grant</span>
            </div>
            <div className={styles.compareCard}>
              <Image src={Comps} alt="Compensation" />
              <span>Total Compensation</span>
            </div>
          </div>

          <p className={styles.compareFooter}>
            And other performance and compensation metrics
          </p>
        </div>
      </div>
    </div>
  );
};

export default RightContent;
