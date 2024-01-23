// Step.tsx
import React, {ReactNode} from 'react';

interface StepProps {
  stepNumber: number;
  currentStep: number;
  children: ReactNode;
}

const Step: React.FC<StepProps> = ({ stepNumber, currentStep, children }) => {
  return (
    <div style={{ display: stepNumber === currentStep ? 'block' : 'none' }}>
      {children}
    </div>
  );
};

export default Step;
