// pages/onboarding/ceo/Step1.tsx
import React from 'react';
import StepComponent from '../../Common/StepComponent';
import SpeedoMeter from '../../../Components/Common/SpeedMeter';
import styles from '../../Common/Onboarding.module.scss';
// import styles from '../../Common/Onboarding.module.scss';


const Step3: React.FC = () => {
  const heading = 'Number of employees in my company:';
  const description = 'Number of employees is one of the factors to compare the size of your role with the market.';
  
  return (

    <div className={styles.act_stepsgrid}>
        <StepComponent heading={heading} description={description} />
        <div className=''>
            <SpeedoMeter />
        </div>
    </div>
)};

export default Step3;
