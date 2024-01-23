import React from 'react';
import styles from '../../../Components/Common/SpeedMeter/speedmeter.module.scss';

interface SpeedoMeterProps {
//   text: string;
//   onClick: () => void;
}

const SpeedoMeter: React.FC<SpeedoMeterProps> = ({  }) => {
  return (
    <div className={styles.act_speedmeterBox}>
        <div className={`${styles.act_speedmeterBox__inner} text-center`}>
            <h2 className={styles.act_speedmeterBox__heading}>Size of your company By Revenue</h2>
            <p className={styles.act_speedmeterBox__txt}>Based on data of public companies</p>
        </div>
    </div>
  );
};

export default SpeedoMeter;
