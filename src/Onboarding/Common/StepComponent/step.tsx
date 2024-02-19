// Step.tsx
import React, { ReactNode } from 'react'

interface StepProps {
  stepNumber: number
  currentStep: number
  children: ReactNode
}

const Step = ({ stepNumber, currentStep, children }: StepProps) => {
  return (
    <>{stepNumber === currentStep && <div className="w-100">{children}</div>}</>
  )
}

export default Step
