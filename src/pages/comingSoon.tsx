import Link from 'next/link'
import React from 'react'
import { useRemoveBodyBorder } from '../Components/Common/Methods'

const ComingSoon = () => {
  useRemoveBodyBorder()
  return (
    <div className="act-comingsoon-wrap">
      <h1 className="h1 act-textgradient--slide mb-0">Coming soon</h1>
      <p className="fs-24">Good things takes time.</p>
      <Link className="act-btn act-btn-primary mt-3" href="/">
        Go back
        <svg
          width="16"
          height="16"
          className='ms-2'
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z"
            fill="#ffffff"
          />
        </svg>
      </Link>
    </div>
  )
}
export default ComingSoon
