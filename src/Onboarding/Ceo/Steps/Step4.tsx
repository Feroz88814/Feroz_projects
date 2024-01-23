// pages/onboarding/ceo/Step1.tsx
import React from 'react';
import StepComponent from '../../Common/StepComponent';
import SpeedoMeter from '../../../Components/Common/SpeedMeter';
import styles from '../../Common/Onboarding.module.scss';


const Step4: React.FC = () => {
  const heading = 'I have been in my role for:';
  
  return (

    <div className={styles.act_stepsgrid}>
        <StepComponent heading={heading} />
        <div className=''>
            <SpeedoMeter />
        </div>
    </div>
)};

export default Step4;
