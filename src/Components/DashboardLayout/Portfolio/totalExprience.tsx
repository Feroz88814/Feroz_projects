import React from 'react'
import HeadingComponent from '../Common/Title';
import MySVGComponent from './Svg';

const TotalExprience = () => {
  return (
    <div className='act-border-rec'>
        <HeadingComponent
            title="Total Experience as a Chief Financial Officer" subTitle={true}
          />
         <MySVGComponent />
    </div>
  )
}

export default TotalExprience;

