import React from 'react'
import StepComponent from '../Common/StepComponent'

const SuccessMsgPage = ({ setIsVideoSmall }: any) => {
  const [isUserEligible, setIsUserEligible] = React.useState(false)

  React.useEffect(() => {
    setIsVideoSmall(false)
    setTimeout(() => {
      setIsUserEligible(true)
    }, 2000)
  }, [setIsVideoSmall])

  return (
    <div>
      {isUserEligible ? (
        <StepComponent
          heading="You are eligible!"
          description="Check your actualized dashboard"
        />
      ) : (
        <StepComponent
          heading="Your dashboard has now been created."
          description="We will confirm your membership soon."
        />
      )}
    </div>
  )
}

export default SuccessMsgPage
