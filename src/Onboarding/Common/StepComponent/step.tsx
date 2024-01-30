// Step.tsx
import React, { ReactNode } from 'react'

interface StepProps {
  stepNumber: number
  currentStep: number
  children: ReactNode
}

const Step: React.FC<StepProps> = ({ stepNumber, currentStep, children }) => {
  return <>{stepNumber === currentStep && <div>{children}</div>}</>
}

export default Step
