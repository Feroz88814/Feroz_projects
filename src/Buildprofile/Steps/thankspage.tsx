import React from 'react'
import { useRemoveBodyBorder } from '../../Components/Common/Methods'
const ThanksPage = () => {
  useRemoveBodyBorder()
  return (
    <div>
      <>
        <div className=''>
          <h2>Thank you for answering!</h2>
          <p>Your profile is evolving</p>
        </div>
      </>
    </div>
  )
}

export default ThanksPage
