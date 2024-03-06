import React from 'react'
import HeadingComponent from '../../../../Common/Title'
import MySVGComponent from '../Svg'

const TotalExprience = () => {
  return (
    <div className="act-border-rec">
      <HeadingComponent
        title="Total Experience as a Chief Financial Officer"
        subTitle={true}
      />
      <div className="m-4 d-flex justify-content-center">
        <MySVGComponent />
      </div>
    </div>
  )
}

export default TotalExprience
