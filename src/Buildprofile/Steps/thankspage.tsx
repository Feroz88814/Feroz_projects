import React, { useState, useEffect } from 'react'

const ThanksPage = () => {
  useEffect(() => {
    const body = document.body
    if (body) {
      body.classList.add('removeframeborder')
      return () => {
        body.classList.remove('removeframeborder')
      }
    }
  }, [])

  return (
    <div>
      <>
        <div>
          <h2>Thank you for answering!</h2>
          <p>Your profile is evolving</p>
        </div>
      </>
    </div>
  )
}

export default ThanksPage
