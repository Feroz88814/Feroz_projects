// pages/onboarding/ceo/Step1.tsx
import React from 'react';
import StepComponent from '../../Common/StepComponent';
// import styles from '../../Common/Onboarding.module.scss';


const Step1: React.FC = () => {
  const heading = 'Industry group of my company';
  const description = 'Actualized provides insights related to your industry group.';
  
  return (
    <div>
      <StepComponent heading={heading} description={description} />
    </div>
)};

export default Step1;
